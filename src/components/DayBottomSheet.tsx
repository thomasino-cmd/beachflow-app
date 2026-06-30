import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Wallet, Mic, Image as ImageIcon, Camera, CloudRain, AlertCircle, Plus } from 'lucide-react';
import { Button } from './ui/Button';
import { DayNote, LogEntry } from '../types';
import { formatDateKey, calculateHours } from '../utils/helpers';

interface DayBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
  currentScreen: string;
  getLog: (date: Date) => LogEntry | undefined;
  updateLog: (entry: LogEntry) => void;
  getNote: (date: Date) => DayNote | undefined;
  updateNote: (date: string, text: string, extra?: Partial<DayNote>) => void;
  summerDuration: number;
}

export const DayBottomSheet = ({
  isOpen,
  onClose,
  selectedDate,
  currentScreen,
  getLog,
  updateLog,
  getNote,
  updateNote,
  summerDuration
}: DayBottomSheetProps) => {
  const [isRecording, setIsRecording] = React.useState(false);
  const mediaRecorder = React.useRef<MediaRecorder | null>(null);
  const audioChunks = React.useRef<Blob[]>([]);
  const [localText, setLocalText] = React.useState('');

  const currentNoteText = getNote(selectedDate)?.text || '';

  const isSelectedRetro = (() => {
    try {
      const m = selectedDate.getMonth(); // 4 = May, 5 = June
      const d = selectedDate.getDate();
      return (m === 4 || m === 5) && !(m === 4 && (d === 1 || d === 2 || d === 3));
    } catch {
      return false;
    }
  })();

  const getSelectedDayEarnings = (log: LogEntry | undefined) => {
    if (!log) return 0;
    if (log.isRainedOut) return 0;
    if (isSelectedRetro) {
      const hours = calculateHours(log.start, log.end);
      return hours * 10;
    }
    if (log.customAmount !== undefined) return log.customAmount;
    return 50;
  };

  React.useEffect(() => {
    if (isOpen) {
      setLocalText(currentNoteText);
    }
  }, [isOpen, selectedDate, currentNoteText]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
        // In a real app, you'd upload this blob to Firebase Storage. 
        // For now, we simulate the success.
        updateNote(formatDateKey(selectedDate), getNote(selectedDate)?.text || '', { hasAudio: true });
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Permesso microfono negato o non supportato.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Simulate photo upload
      updateNote(formatDateKey(selectedDate), getNote(selectedDate)?.text || '', { hasImages: true });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              updateNote(formatDateKey(selectedDate), localText);
              onClose();
            }}
            className="fixed inset-0 bg-black/40 z-[90] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-[100] bg-white rounded-t-[40px] p-6 pb-12 shadow-2xl safe-pb"
          >
            <div className="w-12 h-1.5 bg-surface-variant rounded-full mx-auto mb-6" />
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-2xl font-bold">{currentScreen === 'log' ? 'Log Lavoro' : 'Dettagli Giorno'}</h3>
                <p className="text-sm text-primary font-bold uppercase tracking-widest">{selectedDate.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <button 
                onClick={() => {
                  updateNote(formatDateKey(selectedDate), localText);
                  onClose();
                }} 
                className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              {currentScreen === 'log' && (
                <div className="space-y-6">
                  {/* Unified Status Choice */}
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-4">Stato del Giorno</label>
                  <div className="grid grid-cols-1 gap-3">
                    {/* Worked Day Option */}
                    <button 
                      onClick={() => {
                        const current = getLog(selectedDate);
                        const isActive = current?.isWorked && !current?.isRainedOut && !current?.isSick;
                        updateLog({
                          date: formatDateKey(selectedDate),
                          start: current?.start || '08:00',
                          end: current?.end || '14:00',
                          isPaid: current?.isPaid || false,
                          isWorked: !isActive,
                          isRainedOut: false,
                          isSick: false
                        });
                      }}
                      className={`w-full h-14 rounded-full flex items-center justify-between px-6 border-2 transition-all ${getLog(selectedDate)?.isWorked && !getLog(selectedDate)?.isRainedOut && !getLog(selectedDate)?.isSick ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold' : 'bg-white border-surface-variant text-on-surface-variant opacity-60'}`}
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className={getLog(selectedDate)?.isWorked && !getLog(selectedDate)?.isRainedOut && !getLog(selectedDate)?.isSick ? 'text-emerald-600' : ''} />
                        <span className="font-bold">Giorno Lavorato</span>
                      </div>
                      {getLog(selectedDate)?.isWorked && !getLog(selectedDate)?.isRainedOut && !getLog(selectedDate)?.isSick ? <CheckCircle size={20} /> : <div className="w-5 h-5 rounded-full border-2 border-surface-variant" />}
                    </button>

                    {/* Canceled for Rain Option */}
                    <button 
                      onClick={() => {
                        const current = getLog(selectedDate);
                        const isActive = current?.isRainedOut;
                        updateLog({
                          date: formatDateKey(selectedDate),
                          start: current?.start || '08:00',
                          end: current?.end || '14:00',
                          isPaid: current?.isPaid || false,
                          isWorked: false,
                          isRainedOut: !isActive,
                          isSick: false
                        });
                      }}
                      className={`w-full h-14 rounded-full flex items-center justify-between px-6 border-2 transition-all ${getLog(selectedDate)?.isRainedOut ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'bg-white border-surface-variant text-on-surface-variant opacity-60'}`}
                    >
                      <div className="flex items-center gap-3">
                        <CloudRain size={20} className={getLog(selectedDate)?.isRainedOut ? 'text-blue-600' : ''} />
                        <span className="font-bold">Cancellato per Pioggia</span>
                      </div>
                      {getLog(selectedDate)?.isRainedOut ? <CheckCircle size={20} /> : <div className="w-5 h-5 rounded-full border-2 border-surface-variant" />}
                    </button>

                    {/* Injury Option */}
                    <button 
                      onClick={() => {
                        const current = getLog(selectedDate);
                        const isActive = current?.isSick;
                        updateLog({
                          date: formatDateKey(selectedDate),
                          start: current?.start || '08:00',
                          end: current?.end || '14:00',
                          isPaid: current?.isPaid || false,
                          isWorked: false,
                          isRainedOut: false,
                          isSick: !isActive
                        });
                      }}
                      className={`w-full h-14 rounded-full flex items-center justify-between px-6 border-2 transition-all ${getLog(selectedDate)?.isSick ? 'bg-red-50/60 border-red-600 text-red-950 font-bold shadow-sm' : 'bg-white border-surface-variant text-on-surface-variant opacity-60'}`}
                    >
                      <div className="flex items-center gap-3">
                        <Plus size={20} strokeWidth={4.5} className={getLog(selectedDate)?.isSick ? 'text-red-600' : 'text-slate-400'} />
                        <span className="font-bold">Infortunio / Malattia</span>
                      </div>
                      {getLog(selectedDate)?.isSick ? <CheckCircle size={20} className="text-red-600" /> : <div className="w-5 h-5 rounded-full border-2 border-surface-variant" />}
                    </button>
                  </div>



                  {getLog(selectedDate)?.isWorked && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-6 overflow-hidden"
                    >
                      <div className="flex gap-4">
                        <div className="flex-1 space-y-1">
                          <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-4">Inizio</label>
                          <input 
                            type="time" 
                            value={getLog(selectedDate)?.start || '08:00'}
                            onChange={(e) => updateLog({...getLog(selectedDate)!, start: e.target.value})}
                            className="w-full h-14 bg-surface rounded-full border border-surface-variant px-6 font-bold text-primary focus:ring-2 focus:ring-primary outline-none"
                          />
                        </div>
                        <div className="flex-1 space-y-1">
                          <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-4">Fine</label>
                          <input 
                            type="time" 
                            value={getLog(selectedDate)?.end || '14:00'}
                            onChange={(e) => updateLog({...getLog(selectedDate)!, end: e.target.value})}
                            className="w-full h-14 bg-surface rounded-full border border-surface-variant px-6 font-bold text-on-surface focus:ring-2 focus:ring-primary outline-none"
                          />
                        </div>
                      </div>

                      {/* Efficiency & Earnings Indicator */}
                      <div className="bg-primary/5 p-6 rounded-3xl space-y-6 border border-primary/10">
                        <div className="space-y-4">
                          <div className="flex justify-between items-end">
                            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Resoconto Ore</span>
                            <span className="font-bold text-primary">{calculateHours(getLog(selectedDate)?.start || '08:00', getLog(selectedDate)?.end || '14:00').toFixed(1)} / {summerDuration.toFixed(1)}h</span>
                          </div>
                          <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(100, (calculateHours(getLog(selectedDate)?.start || '08:00', getLog(selectedDate)?.end || '14:00') / summerDuration) * 100)}%` }}
                              className={`h-full transition-colors ${calculateHours(getLog(selectedDate)?.start || '08:00', getLog(selectedDate)?.end || '14:00') >= summerDuration ? 'bg-green-500' : 'bg-primary'}`}
                            />
                          </div>
                        </div>

                        <div className="pt-4 border-t border-primary/10 flex justify-between items-center">
                          <div>
                            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">
                              {isSelectedRetro ? 'Guadagno Orario (10€/h)' : 'Guadagno Fisso'}
                            </p>
                            <p className={`text-2xl font-bold ${getLog(selectedDate)?.isRainedOut ? 'text-blue-500' : getLog(selectedDate)?.customAmount === 30 ? 'text-red-600' : 'text-primary'}`}>
                              €{getLog(selectedDate)?.isRainedOut ? '0' : getSelectedDayEarnings(getLog(selectedDate))}
                            </p>
                          </div>
                          {getLog(selectedDate)?.customAmount === 30 && (
                            <div className="bg-red-50 p-4 rounded-2xl border border-red-200 flex gap-3 flex-1 ml-4">
                              <AlertCircle className="text-red-500 shrink-0" size={20} />
                              <p className="text-xs font-bold text-red-700 leading-tight">
                                PAGAMENTO RIDOTTO: Trattenuta di 20€ per "apprendimento".
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Paid Toggle */}
                    <button 
                      onClick={() => updateLog({...getLog(selectedDate)!, isPaid: !getLog(selectedDate)?.isPaid})}
                      className={`w-full h-14 rounded-full flex items-center justify-between px-6 border-2 transition-all ${getLog(selectedDate)?.isPaid ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-surface-variant text-on-surface-variant opacity-60'}`}
                    >
                      <div className="flex items-center gap-3">
                        <Wallet size={20} />
                        <span className="font-bold">Pagamento Ricevuto</span>
                      </div>
                      {getLog(selectedDate)?.isPaid ? <CheckCircle size={20} /> : <div className="w-5 h-5 rounded-full border-2 border-surface-variant" />}
                    </button>
                  </motion.div>
                )}
              </div>
            )}

              {/* Notes Section */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-4">Note Libere</label>
                <textarea 
                  value={localText}
                  onChange={(e) => setLocalText(e.target.value)}
                  onBlur={() => {
                    updateNote(formatDateKey(selectedDate), localText);
                  }}
                  className="w-full h-32 bg-surface p-4 rounded-3xl border border-surface-variant focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none font-medium placeholder:text-on-surface-variant/40"
                  placeholder="Scrivi qui i dettagli della giornata..."
                />
                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      if (!isRecording) {
                        startRecording();
                      } else {
                        stopRecording();
                      }
                    }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all group active:scale-90 ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-surface-container text-primary'}`}
                  >
                    <Mic size={20} />
                  </button>
                  <label className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary active:scale-90 transition-transform cursor-pointer" title="Scatta Foto">
                    <Camera size={20} />
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoUpload} />
                  </label>
                  <label className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary active:scale-90 transition-transform cursor-pointer" title="Scegli dalla Galleria">
                    <ImageIcon size={20} />
                    <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  </label>
                  {getNote(selectedDate)?.hasAudio && (
                    <div className="flex-1 flex items-center gap-2 bg-primary/5 px-4 rounded-full border border-primary/10">
                      <div className="flex gap-0.5 items-end h-4">
                        {[1,2,3,4,3,2,1].map((h, i) => (
                          <div key={i} className="w-1 bg-primary rounded-full animate-bounce" style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s` }} />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-primary uppercase">Nota Vocale Registrata</span>
                    </div>
                  )}
                </div>
              </div>

              <Button 
                className="w-full h-16 mt-4 shadow-xl" 
                onClick={() => {
                  updateNote(formatDateKey(selectedDate), localText);
                  onClose();
                }}
              >
                Fatto
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
