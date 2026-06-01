import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Nfc, Fingerprint, Signal } from 'lucide-react';
import { Button } from './ui/Button';
import { Screen, NfcDevice } from '../types';

interface NfcConfigProps {
  navigate: (screen: Screen) => void;
  onConfig: (device: NfcDevice) => void;
}

export const NfcConfig = ({ navigate, onConfig }: NfcConfigProps) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<'umbrella' | 'cabin' | 'service'>('umbrella');
  const [isConfiguring, setIsConfiguring] = useState(false);

  const handleConfig = async () => {
    if (!name.trim()) return;
    
    if (!('NDEFReader' in window)) {
      alert("Il tuo browser o dispositivo non supporta l'NFC Web API. Assicurati di usare Chrome su Android.");
      return;
    }

    setIsConfiguring(true);
    
    try {
      // @ts-ignore
      const ndef = new NDEFReader();
      await ndef.write({
        records: [
          { recordType: "text", data: JSON.stringify({ name, type, id: Math.random().toString(36).substr(2, 9) }) }
        ]
      });

      onConfig({
        id: Math.random().toString(36).substr(2, 9),
        name: name,
        type: type,
        uid: 'NFC-TAG-ID', // In a real scenario we'd try to get the serial number if possible
        lastConfigured: new Date().toISOString()
      });
      setIsConfiguring(false);
      alert("Sensore configurato con successo!");
    } catch (error) {
      console.error("NFC Error:", error);
      setIsConfiguring(false);
      alert("Errore durante la scrittura: " + (error instanceof Error ? error.message : "Riprova."));
    }
  };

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

      <div className="relative aspect-square rounded-3xl overflow-hidden bg-primary-container/10 flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&q=80" 
          alt="NFC Tag" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <motion.div 
          animate={isConfiguring ? { scale: [1, 1.2, 1], rotate: [0, 360] } : { scale: [1, 1.1, 1] }} 
          transition={{ repeat: Infinity, duration: isConfiguring ? 1 : 2 }}
          className="w-40 h-40 rounded-full border-4 border-primary ring-8 ring-primary/10 flex items-center justify-center bg-white/40 backdrop-blur-md shadow-2xl"
        >
          <Nfc size={64} className="text-primary" />
        </motion.div>
      </div>

      <section className="text-center space-y-4 px-4">
        <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          {isConfiguring ? 'Scrittura in corso...' : 'Pronto per l\'accoppiamento'}
        </div>
        <p className="text-on-surface-variant">Avvicina il sensore vergine alla parte superiore del telefono per iniziare la configurazione.</p>
      </section>

      <div className="space-y-4">
        <div className="space-y-2 px-4">
          <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Nome Sensore</label>
          <input 
            type="text" 
            placeholder="Es: Settore A - Ombrellone 12" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-16 rounded-full bg-white border border-surface-variant px-8 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
          />
        </div>
        
        <div className="space-y-2 px-4">
          <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Tipo Servizio</label>
          <select 
            className="w-full h-16 rounded-full bg-white border border-surface-variant px-8 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            value={type}
            onChange={(e) => setType(e.target.value as any)}
          >
            <option value="umbrella">Umbrella (Ombrellone)</option>
            <option value="cabin">Cabin (Cabina)</option>
            <option value="service">Service (Ristorazione)</option>
          </select>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-surface-container rounded-2xl p-4 flex items-center justify-around border border-surface-variant">
          <div className="flex items-center gap-3">
            <Signal size={18} className="text-primary" />
            <div>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant opacity-60">Signal</p>
              <p className="text-sm font-bold">Excellent</p>
            </div>
          </div>
          <div className="w-px h-8 bg-surface-variant" />
          <div className="flex items-center gap-3">
            <Fingerprint size={18} className="text-primary" />
            <div>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant opacity-60">UID Detected</p>
              <p className="text-sm font-mono font-bold">04:D2:7A:B1:0E</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 pt-0">
        <Button 
          className="w-full h-16 uppercase tracking-widest" 
          variant="primary"
          disabled={!name.trim() || isConfiguring}
          onClick={handleConfig}
        >
          {isConfiguring ? 'Scrittura...' : 'Configura Sensore'}
        </Button>
      </div>
    </motion.div>
  );
};
