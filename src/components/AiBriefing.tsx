import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, AlertCircle, TrendingUp, Sun, Wind } from 'lucide-react';
import { generateBeachBriefing } from '../services/aiService';
import { Weather, DayNote } from '../types';

interface AiBriefingProps {
  weather: Weather;
  notes: DayNote[];
  userName: string;
}

export const AiBriefing = ({ weather, notes, userName }: AiBriefingProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const loadBriefing = async () => {
    setLoading(true);
    setIsOpen(true);
    const result = await generateBeachBriefing(weather, notes, userName);
    setData(result);
    setLoading(false);
  };

  return (
    <div className="mt-6">
      <button 
        onClick={loadBriefing}
        className="w-full h-16 rounded-3xl bg-gradient-to-r from-primary to-blue-600 text-white flex items-center justify-between px-6 shadow-lg active:scale-95 transition-transform group"
      >
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Sparkles size={20} />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80">AI Insight</p>
            <p className="font-bold">Chiedi a Onda</p>
          </div>
        </div>
        <TrendingUp size={24} className="opacity-40" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[300] flex items-end justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-lg bg-white rounded-[2.5rem] overflow-hidden relative shadow-2xl"
            >
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-primary">
                      <Sparkles size={24} />
                      <h3 className="text-2xl font-black tracking-tighter">Onda Briefing</h3>
                    </div>
                    <p className="text-on-surface-variant text-sm font-medium">Il tuo assistente balneare intelligente</p>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {loading ? (
                  <div className="py-20 flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="text-sm font-bold text-primary uppercase tracking-widest animate-pulse">Analisi onde in corso...</p>
                  </div>
                ) : data && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10">
                      <h4 className="text-lg font-bold text-primary mb-2">{data.title}</h4>
                      <p className="text-on-surface-variant leading-relaxed italic">"{data.motivation}"</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center flex-shrink-0">
                          <Wind size={24} />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-1">Consiglio Tecnico</p>
                          <p className="text-on-surface font-medium">{data.advice}</p>
                        </div>
                      </div>

                      {data.alerts && data.alerts.map((alert: string, i: number) => (
                        <div key={i} className="flex gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0">
                            <AlertCircle size={24} />
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-red-500 mb-1">Allerta</p>
                            <p className="text-on-surface font-medium">{alert}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="text-[10px] text-on-surface-variant opacity-60 text-center uppercase tracking-widest font-bold">
                      Generato da Gemini • Ispirato dal Mediterraneo
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
