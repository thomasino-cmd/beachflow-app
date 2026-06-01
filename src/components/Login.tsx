import React from 'react';
import { motion } from 'motion/react';
import { Waves, LogIn } from 'lucide-react';
import { Button } from './ui/Button';
import { signInWithGoogle } from '../lib/firebase';

export const Login = () => {
  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center p-8 text-center overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -z-10" />
      
      {/* Decorative Waves */}
      <motion.div 
        animate={{ 
          x: [0, -100, 0],
          y: [0, 50, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-20 -left-20 text-primary/10"
      >
        <Waves size={300} />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-8 relative z-10"
      >
        <div className="w-24 h-24 rounded-[2rem] bg-primary flex items-center justify-center text-white mx-auto shadow-2xl">
          <Waves size={48} />
        </div>
        
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-on-surface">BeachFlow</h1>
          <p className="text-on-surface-variant mt-2 font-medium">Gestione intelligente per operatori balneari</p>
        </div>

        <div className="pt-8 space-y-4">
          <Button onClick={signInWithGoogle} className="w-full h-16 shadow-xl">
            <LogIn size={20} />
            Accedi con Google
          </Button>
          <p className="text-xs text-on-surface-variant opacity-60">I tuoi dati verranno sincronizzati in tempo reale sul cloud.</p>
        </div>
      </motion.div>
      
      <div className="absolute bottom-8 text-[10px] font-bold uppercase tracking-widest opacity-40 text-primary">
        Professional Beach Solutions
      </div>
    </div>
  );
};
