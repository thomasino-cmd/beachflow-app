import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Fingerprint, Info, Nfc } from 'lucide-react';
import { Screen, NfcDevice } from '../types';

interface NfcHistoryProps {
  navigate: (screen: Screen) => void;
  devices: NfcDevice[];
}

export const NfcHistory = ({ navigate, devices }: NfcHistoryProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="py-6 space-y-6"
    >
      <div className="flex items-center mb-2">
        <button onClick={() => navigate('settings')} className="p-2 text-primary hover:bg-primary-container/20 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="space-y-4 px-2">
        {devices.length === 0 && (
          <div className="text-center py-20 opacity-40">
            <Nfc size={48} className="mx-auto mb-4" />
            <p className="font-medium">Nessun sensore configurato</p>
          </div>
        )}
        {devices.map((device) => (
          <div key={device.id} className="bg-white p-5 rounded-[2rem] border border-surface-variant shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              device.type === 'umbrella' ? 'bg-blue-50 text-blue-500' : 
              device.type === 'cabin' ? 'bg-orange-50 text-orange-500' : 
              'bg-green-50 text-green-500'
            }`}>
              <Nfc size={24} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-on-surface">{device.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <Fingerprint size={12} className="text-on-surface-variant opacity-60" />
                <p className="text-xs font-mono text-on-surface-variant uppercase">{device.uid}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Last Sync</p>
              <p className="text-xs font-bold">{new Date(device.lastConfigured).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 pt-8">
        <div className="bg-surface-container rounded-2xl p-5 flex gap-4 border border-surface-variant">
          <Info className="text-primary shrink-0" size={20} />
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Questa cronologia mostra tutti i dispositivi NFC configurati. Puoi ri-associare un sensore esistente dalla schermata di pairing se necessario.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
