import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { 
  INITIAL_NOTES, 
  INITIAL_LOGS 
} from './data/mockData';
import { 
  formatDateKey, 
  calculateHours 
} from './utils/helpers';
import { 
  Screen, 
  DayNote, 
  LogEntry, 
  Weather 
} from './types';

// Firebase
import { auth } from './lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { importHistoricalData } from './services/dataImport';
import { 
  saveUserProfile, 
  subscribeToLogs, 
  subscribeToNotes, 
  saveLogEntry, 
  saveDayNote, 
  saveScheduleSettings, 
  getScheduleSettings,
  deleteDayNote,
  subscribeToNfcDevices,
  saveNfcDevice
} from './services/firebaseService';

// Weather Service
import { fetchWeather } from './services/weatherService';

// Components
import { Header, MobileNav } from './components/Navigation';
import { Shoreline } from './components/Shoreline';
import { Stats } from './components/Stats';
import { Log } from './components/Log';
import { Settings } from './components/Settings';
import { Success } from './components/Success';
import { NfcConfig } from './components/NfcConfig';
import { NfcHistory } from './components/NfcHistory';
import { ScheduleSettings } from './components/ScheduleSettings';
import { DayBottomSheet } from './components/DayBottomSheet';
import { Login } from './components/Login';

// Hooks
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [currentScreen, setCurrentScreen] = useState<Screen>('shoreline');

  // Connection Listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // NFC Scan Setup
    if ('NDEFReader' in window) {
      const ndef = new (window as any).NDEFReader();
      ndef.scan().then(() => {
        ndef.addEventListener("reading", ({ message, serialNumber }: any) => {
          const decoder = new TextDecoder();
          for (const record of message.records) {
            if (record.recordType === "text") {
              try {
                const data = JSON.parse(decoder.decode(record.data));
                setScannedDevice({ ...data, serialNumber });
                setTimeout(() => setScannedDevice(null), 5000);
              } catch (e) {}
            }
          }
        });
      }).catch((err: any) => console.log("NFC scan failed", err));
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);
  
  const [notes, setNotes] = useState<DayNote[]>(INITIAL_NOTES);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);

  const [isOnShift, setIsOnShift] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [weather, setWeather] = useState<Weather>({ temp: 24, condition: 'Caricamento...', pressure: 1013 });
  const [locationName, setLocationName] = useState('Località ignota');

  const [summerStart, setSummerStart] = useState('12:00');
  const [summerEnd, setSummerEnd] = useState('16:00');
  const [activeDays, setActiveDays] = useState([true, true, true, true, true, false, false]);
  const [nfcDevices, setNfcDevices] = useState<any[]>([]);
  const [scannedDevice, setScannedDevice] = useState<any | null>(null);

  const navigate = (screen: Screen) => setCurrentScreen(screen);

  // Auth Listener
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
      if (u) {
        saveUserProfile(u);
        importHistoricalData(u.uid);
      }
    });
  }, []);

  // Firebase Sync
  useEffect(() => {
    if (!user) return;

    const unsubLogs = subscribeToLogs(user.uid, (data) => {
      if (data.length > 0) setLogs(data);
    });
    
    const unsubNotes = subscribeToNotes(user.uid, (data) => {
      if (data.length > 0) setNotes(data);
    });

    getScheduleSettings(user.uid).then(settings => {
      if (settings) {
        setSummerStart(settings.summerStart);
        setSummerEnd(settings.summerEnd);
        setActiveDays(settings.activeDays);
      }
    });

    const unsubNfc = subscribeToNfcDevices(user.uid, (data) => {
      setNfcDevices(data);
    });

    return () => {
      unsubLogs();
      unsubNotes();
      unsubNfc();
    };
  }, [user]);

  // Sync Settings to Firebase
  useEffect(() => {
    if (user) {
      saveScheduleSettings(user.uid, { summerStart, summerEnd, activeDays });
    }
  }, [summerStart, summerEnd, activeDays, user]);

  // Real Geolocation and Weather
  useEffect(() => {
    const updateWeather = async () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords;
          const data = await fetchWeather(latitude, longitude);
          setWeather(data);
          
          // Reverse geocoding for a better name (simple fallback)
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const geo = await res.json();
            setLocationName(geo.address.city || geo.address.town || geo.address.village || 'Vostra Spiaggia');
          } catch {
            setLocationName('Vostra Spiaggia');
          }
        }, () => {
          // Default to Rome if denied
          fetchWeather(41.9, 12.5).then(setWeather);
          setLocationName('Spiaggia (Default)');
        });
      } else {
        // Fallback for browsers without geolocation
        fetchWeather(41.9, 12.5).then(setWeather);
        setLocationName('Spiaggia (Default)');
      }
    };

    updateWeather();
    const interval = setInterval(updateWeather, 600000); // 10 min
    return () => clearInterval(interval);
  }, []);

  const summerDuration = calculateHours(summerStart, summerEnd);

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setIsSheetOpen(true);
  };

  const handleStartShift = () => {
    const today = formatDateKey(new Date());
    const existingLog = logs.find(l => l.date === today);
    
    if (existingLog && existingLog.isWorked) {
      updateLog({ ...existingLog, end: summerEnd });
    } else {
      updateLog({
        date: today,
        start: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
        end: summerEnd,
        isPaid: false,
        isWorked: true,
      });
    }
    setIsOnShift(true);
  };

  const handleEndShift = () => {
    setIsOnShift(false);
    setIsPaused(false);
    navigate('success');
  };

  const hasNote = (date: Date) => notes.some(n => n.date === formatDateKey(date));
  const getNote = (date: Date) => notes.find(n => n.date === formatDateKey(date));
  const getLog = (date: Date) => logs.find(l => l.date === formatDateKey(date));

  const updateLog = (entry: LogEntry) => {
    setLogs(prev => {
      const filtered = prev.filter(l => l.date !== entry.date);
      return [...filtered, entry];
    });
    if (user) saveLogEntry(user.uid, entry);
  };

  const updateNote = (date: string, text: string, extra?: Partial<DayNote>) => {
    const existing = notes.find(n => n.date === date);
    const updatedNote = {
      ...existing,
      date,
      text: text !== undefined ? text : (existing?.text || ''),
      ...extra
    };

    setNotes(prev => {
      const filtered = prev.filter(n => n.date !== date);
      if (!updatedNote.text.trim() && !updatedNote.hasAudio && !updatedNote.hasImages) return filtered;
      return [...filtered, updatedNote as DayNote];
    });

    if (user) {
      if (!updatedNote.text.trim() && !updatedNote.hasAudio && !updatedNote.hasImages) {
        deleteDayNote(user.uid, date);
      } else {
        saveDayNote(user.uid, updatedNote as DayNote);
      }
    }
  };

  if (authLoading) return null;
  if (!user) return <Login />;

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentScreen={currentScreen} navigate={navigate} isOnline={isOnline} />

      <main className={`flex-1 md:pt-20 pt-16 pb-28 md:pb-8 max-w-lg mx-auto w-full px-4`}>
        <AnimatePresence mode="wait">
          {currentScreen === 'shoreline' && (
            <Shoreline 
              isOnShift={isOnShift}
              isPaused={isPaused}
              setIsPaused={setIsPaused}
              handleStartShift={handleStartShift}
              handleEndShift={handleEndShift}
              weather={weather}
              summerStart={summerStart}
              locationName={locationName}
              notes={notes}
              userName={user?.displayName || 'Operatore'}
              scannedDevice={scannedDevice}
            />
          )}

          {currentScreen === 'success' && <Success navigate={navigate} />}

          {currentScreen === 'stats' && (
            <Stats 
              navigate={navigate}
              weekOffset={weekOffset}
              setWeekOffset={setWeekOffset}
              handleDayClick={handleDayClick}
              hasNote={hasNote}
              logs={logs}
            />
          )}

          {currentScreen === 'log' && (
            <Log 
              monthOffset={monthOffset}
              setMonthOffset={setMonthOffset}
              handleDayClick={handleDayClick}
              getLog={getLog}
              hasNote={hasNote}
            />
          )}

          {currentScreen === 'settings' && <Settings navigate={navigate} logs={logs} />}
          {currentScreen === 'nfc-config' && (
            <NfcConfig 
              navigate={navigate} 
              onConfig={(device) => {
                if (user) saveNfcDevice(user.uid, device);
                navigate('nfc-history');
              }}
            />
          )}
          {currentScreen === 'nfc-history' && <NfcHistory navigate={navigate} devices={nfcDevices} />}
          
          {currentScreen === 'schedule-settings' && (
            <ScheduleSettings 
              navigate={navigate}
              summerStart={summerStart}
              setSummerStart={setSummerStart}
              summerEnd={summerEnd}
              setSummerEnd={setSummerEnd}
              activeDays={activeDays}
              setActiveDays={setActiveDays}
              summerDuration={summerDuration}
            />
          )}
        </AnimatePresence>
      </main>

      <DayBottomSheet 
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        selectedDate={selectedDate}
        currentScreen={currentScreen}
        getLog={getLog}
        updateLog={updateLog}
        getNote={getNote}
        updateNote={updateNote}
        summerDuration={summerDuration}
      />

      <MobileNav currentScreen={currentScreen} navigate={navigate} />
    </div>
  );
}
