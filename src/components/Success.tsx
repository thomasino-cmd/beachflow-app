import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from './ui/Button';
import { Screen } from '../types';

interface SuccessProps {
  navigate: (screen: Screen) => void;
}

export const Success = ({ navigate }: SuccessProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col items-center justify-center p-8 text-center"
    >
      <div className="ripple-bg absolute inset-0 pointer-events-none" />
      
      <div className="relative mb-12">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 100 }}
          className="w-32 h-32 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-xl"
        >
          <CheckCircle size={64} fill="currentColor" fillOpacity={0.2} />
        </motion.div>
        {/* Ripples */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-secondary-container/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-secondary-container/20" />
      </div>

      <h1 className="text-3xl font-bold mb-2">Timbratura Eseguita</h1>
      <p className="text-on-surface-variant mb-1">Baia del Silenzio, Zona 4</p>
      <p className="text-primary font-bold tracking-widest uppercase text-sm">
        {new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
      </p>

      <div className="absolute bottom-12 left-8 right-8 max-w-md mx-auto">
        <Button variant="ghost" className="w-full" onClick={() => navigate('shoreline')}>
          <ArrowLeft size={20} />
          Return to Shoreline
        </Button>
      </div>
    </motion.div>
  );
};
