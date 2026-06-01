import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Clock, Wind, Coffee, LogOut, Sun, Waves } from 'lucide-react';
import { Button } from './ui/Button';
import { Weather, DayNote } from '../types';

interface ShorelineProps {
  isOnShift: boolean;
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
  handleStartShift: () => void;
  handleEndShift: () => void;
  weather: Weather;
  summerStart: string;
  locationName: string;
  notes: DayNote[];
  userName: string;
  scannedDevice: any | null;
}

export const Shoreline = ({ 
  isOnShift, 
  isPaused, 
  setIsPaused, 
  handleStartShift, 
  handleEndShift, 
  weather, 
  summerStart,
  locationName,
  notes,
  userName,
  scannedDevice
}: ShorelineProps) => {
  const [isWashing, setIsWashing] = React.useState(false);
  const [isRippleActive, setIsRippleActive] = React.useState(false);

  const handleStartShiftWithWave = () => {
    setIsWashing(true);
    setIsRippleActive(true);
    // Execute shift start during the peak of the wave transition (around 450ms)
    setTimeout(() => {
      handleStartShift();
    }, 450);

    setTimeout(() => {
      setIsWashing(false);
      setIsRippleActive(false);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="py-6 space-y-6"
    >
      {/* Cartoon Wave Diagonally Washing the Screen */}
      <AnimatePresence>
        {isWashing && (
          <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
            {/* Deep Ocean Blue Wave */}
            <motion.div
              initial={{ x: '-150%', y: '-150%' }}
              animate={{ x: ['-150%', '0%', '150%'], y: ['-145%', '0%', '145%'] }}
              transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
              className="absolute w-[300vw] h-[300vh] rotate-45"
              style={{ top: '-100vh', left: '-100vw', backgroundColor: '#0c4a6e' }}
            >
              {/* Wave Crest SVG on leading edge */}
              <div className="absolute right-0 top-0 bottom-0 w-32 translate-x-full h-full pointer-events-none text-[#0c4a6e]">
                <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-16 h-full fill-current">
                  <path d="M0,0 Q30,50 0,100 T0,200 T0,300 T0,400 T0,500 T0,600 T0,700 T0,800 T0,900 T0,1000 L100,1000 L100,0 Z" />
                </svg>
              </div>
            </motion.div>

            {/* Medium Turquoise Wave */}
            <motion.div
              initial={{ x: '-150%', y: '-150%' }}
              animate={{ x: ['-150%', '0%', '150%'], y: ['-145%', '0%', '145%'] }}
              transition={{ duration: 1.3, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
              className="absolute w-[300vw] h-[300vh] rotate-45"
              style={{ top: '-100vh', left: '-100vw', backgroundColor: '#0284c7' }}
            >
              {/* Wave Crest SVG on leading edge */}
              <div className="absolute right-0 top-0 bottom-0 w-32 translate-x-full h-full pointer-events-none text-[#0284c7]">
                <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-16 h-full fill-current">
                  <path d="M0,0 Q30,50 0,100 T0,200 T0,300 T0,400 T0,500 T0,600 T0,700 T0,800 T0,900 T0,1000 L100,1000 L100,0 Z" />
                </svg>
              </div>
            </motion.div>

            {/* Beach Teal Wave */}
            <motion.div
              initial={{ x: '-150%', y: '-150%' }}
              animate={{ x: ['-150%', '0%', '150%'], y: ['-145%', '0%', '145%'] }}
              transition={{ duration: 1.3, delay: 0.16, ease: [0.4, 0, 0.2, 1] }}
              className="absolute w-[300vw] h-[300vh] rotate-45"
              style={{ top: '-100vh', left: '-100vw', backgroundColor: '#06b6d4' }}
            >
              {/* Wave Crest SVG on leading edge */}
              <div className="absolute right-0 top-0 bottom-0 w-32 translate-x-full h-full pointer-events-none text-[#06b6d4]">
                <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-16 h-full fill-current">
                  <path d="M0,0 Q30,50 0,100 T0,200 T0,300 T0,400 T0,500 T0,600 T0,700 T0,800 T0,900 T0,1000 L100,1000 L100,0 Z" />
                </svg>
              </div>
            </motion.div>

            {/* Cartoon Wave Foam (White with styled transparent bubbles) */}
            <motion.div
              initial={{ x: '-150%', y: '-150%' }}
              animate={{ x: ['-150%', '0%', '150%'], y: ['-145%', '0%', '145%'] }}
              transition={{ duration: 1.3, delay: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className="absolute w-[300vw] h-[300vh] rotate-45"
              style={{ top: '-100vh', left: '-100vw', backgroundColor: '#f0fdfa' }}
            >
              {/* Wave Crest SVG on leading edge */}
              <div className="absolute right-0 top-0 bottom-0 w-32 translate-x-full h-full pointer-events-none text-[#f0fdfa]">
                <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-16 h-full fill-current">
                  <path d="M0,0 Q30,50 0,100 T0,200 T0,300 T0,400 T0,500 T0,600 T0,700 T0,800 T0,900 T0,1000 L100,1000 L100,0 Z" />
                </svg>
                {/* Cartoon styling: floating sea-foam bubbles */}
                <div className="absolute top-1/4 right-[200px] w-8 h-8 rounded-full bg-white opacity-40 animate-ping" />
                <div className="absolute top-1/2 right-[120px] w-5 h-5 rounded-full bg-white opacity-40 animate-pulse" />
                <div className="absolute top-2/3 right-[300px] w-12 h-12 rounded-full bg-white opacity-30 animate-bounce" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {scannedDevice && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-24 left-4 right-4 z-[100] bg-primary text-white p-4 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/20 backdrop-blur-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Waves size={24} className="animate-pulse" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">NFC Rilevato</p>
              <p className="font-bold">{scannedDevice.name}</p>
              <p className="text-[10px] opacity-70">SN: {scannedDevice.serialNumber || 'Tag Verificato'}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status Widget */}
      <section className="bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm border border-surface-variant overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <Waves size={120} />
        </div>
        
        <div className={`mb-4 transition-colors ${isOnShift ? 'text-primary' : 'text-slate-300'}`}>
          {isOnShift ? <CheckCircle size={64} fill="currentColor" fillOpacity={0.1} /> : <Clock size={64} />}
        </div>

        <h2 className="text-2xl font-bold text-on-surface mb-1">
          {isOnShift ? 'Attualmente In Turno' : 'Fuori Servizio'}
        </h2>
        
        <p className="text-on-surface-variant">
          {isOnShift 
            ? locationName
            : `Prossimo turno previsto alle ${summerStart}`
          }
        </p>

        {!isOnShift && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 w-full"
          >
            <Button variant="primary" className="w-full h-16 relative overflow-hidden" onClick={handleStartShiftWithWave}>
              {isRippleActive && (
                <motion.div
                  layoutId="buttonRipple"
                  initial={{ scale: 0.1, opacity: 0.5 }}
                  animate={{ scale: 35, opacity: [0.5, 0.8, 0] }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full bg-cyan-300 pointer-events-none"
                />
              )}
              <Wind size={20} className="relative z-10" />
              <span className="relative z-10 font-bold">Inizia Turno</span>
            </Button>
          </motion.div>
        )}
      </section>

      {/* Weather Card */}
      <section className="relative h-48 rounded-3xl overflow-hidden shadow-lg group">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" 
          alt="Beach" 
          className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent p-8 flex justify-between items-end text-white">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">{locationName}</p>
            <div className="flex items-center gap-2">
              <Wind size={24} className="animate-pulse" />
              <span className="text-3xl font-bold">{weather.temp.toFixed(1)}°C</span>
            </div>
            <p className="font-medium">Condizioni {weather.condition}</p>
            <p className="text-xs opacity-80">Pressione Barometrica: {weather.pressure} hPa</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl">
            <Sun size={40} className="text-yellow-200" fill="currentColor" />
          </div>
        </div>
      </section>

      {/* Actions - Only visible when in shift */}
      <AnimatePresence>
        {isOnShift && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-1 gap-4 overflow-hidden"
          >
            <Button 
              variant="secondary" 
              onClick={() => setIsPaused(!isPaused)}
              className={`h-20 text-lg ${isPaused ? 'bg-primary text-white' : ''}`}
            >
              <Coffee size={24} />
              {isPaused ? 'Riprendi Turno' : 'Inizia Pausa'}
            </Button>
            <Button 
              className="h-20 text-lg bg-red-50 text-red-600 border border-red-100"
              onClick={handleEndShift}
            >
              <LogOut size={24} />
              Fine Turno
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
