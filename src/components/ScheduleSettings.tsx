import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Info, Save } from 'lucide-react';
import { Button } from './ui/Button';
import { Screen } from '../types';

interface ScheduleSettingsProps {
  navigate: (screen: Screen) => void;
  summerStart: string;
  setSummerStart: (val: string) => void;
  summerEnd: string;
  setSummerEnd: (val: string) => void;
  activeDays: boolean[];
  setActiveDays: (days: boolean[]) => void;
  summerDuration: number;
}

export const ScheduleSettings = ({
  navigate,
  summerStart,
  setSummerStart,
  summerEnd,
  setSummerEnd,
  activeDays,
  setActiveDays,
  summerDuration
}: ScheduleSettingsProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="py-6 space-y-8"
    >
      <div className="flex items-center mb-2">
        <button onClick={() => navigate('settings')} className="p-2 text-primary hover:bg-primary-container/20 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
      </div>

      <section className="relative h-64 rounded-3xl overflow-hidden -mx-4 shadow-xl">
        <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80" alt="Beach" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent flex flex-col justify-end p-8">
          <h2 className="text-3xl font-bold tracking-tight">Impostazioni<br /><span className="text-primary">Orari Estivi</span></h2>
        </div>
      </section>

      <div className="space-y-8">
        <section>
          <div className="flex justify-between items-end mb-4 px-2">
            <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em]">Fascia Oraria</h3>
            <span className="text-primary font-bold">{summerDuration.toFixed(1)} ore</span>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-surface-variant space-y-6">
            <div className="flex justify-between items-center px-4">
              <div className="text-center flex-1">
                <p className="text-[10px] font-bold text-on-surface-variant opacity-60 mb-1">INIZIO</p>
                <input 
                  type="time" 
                  value={summerStart}
                  onChange={(e) => setSummerStart(e.target.value)}
                  className="text-3xl font-bold text-primary bg-transparent border-none p-0 w-full text-center focus:ring-0"
                />
              </div>
              <div className="h-10 w-px bg-surface-variant" />
              <div className="text-center flex-1">
                <p className="text-[10px] font-bold text-on-surface-variant opacity-60 mb-1">FINE</p>
                <input 
                  type="time" 
                  value={summerEnd}
                  onChange={(e) => setSummerEnd(e.target.value)}
                  className="text-3xl font-bold text-on-surface bg-transparent border-none p-0 w-full text-center focus:ring-0"
                />
              </div>
            </div>
            <div className="px-4">
              <div className="h-3 w-full bg-surface-container rounded-full relative">
                <div className="absolute left-[20%] right-[30%] h-full bg-primary rounded-full">
                  <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full" />
                  <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="text-center">
          <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-6">Giorni di Attività</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((day, idx) => (
              <button 
                key={idx}
                onClick={() => {
                  const newDays = [...activeDays];
                  newDays[idx] = !newDays[idx];
                  setActiveDays(newDays);
                }}
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold transition-all shadow-sm ${activeDays[idx] ? 'bg-primary text-white scale-110 active:scale-100' : 'bg-white border border-surface-variant text-on-surface-variant'}`}
              >
                {day}
              </button>
            ))}
          </div>
        </section>

        <div className="bg-primary/10 p-5 rounded-2xl flex gap-4 border-l-4 border-primary">
          <Info className="text-primary shrink-0" size={20} />
          <p className="text-sm italic text-primary/80 leading-relaxed">
            Questi orari verranno applicati automaticamente a tutti i nuovi turni nel calendario stagionale.
          </p>
        </div>
      </div>
      
      <div className="p-4 pt-12">
        <Button className="w-full h-16 shadow-2xl" variant="primary">
          <Save size={20} />
          Salva Orari
        </Button>
      </div>
    </motion.div>
  );
};
