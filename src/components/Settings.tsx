import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Nfc, History, Calendar, ChevronRight, Download, LogOut } from 'lucide-react';
import { Screen, LogEntry } from '../types';
import { logOut } from '../lib/firebase';

interface SettingsProps {
  navigate: (screen: Screen) => void;
  logs: LogEntry[];
}

export const Settings = ({ navigate, logs }: SettingsProps) => {
  const exportToCSV = () => {
    const workedOrRainedLogs = logs.filter(l => l.isWorked || l.isRainedOut);
    if (workedOrRainedLogs.length === 0) {
      alert("Nessun dato da esportare.");
      return;
    }

    const headers = ['Data', 'Inizio', 'Fine', 'Saldato', 'Lavorato', 'Note', 'Ammontare Personalizzato', 'Pioggia'];
    const rows = workedOrRainedLogs.map(l => [
      l.date,
      l.start,
      l.end,
      l.isPaid ? 'Sì' : 'No',
      l.isWorked ? 'Sì' : 'No',
      l.notes || '',
      l.customAmount || '',
      l.isRainedOut ? 'Sì' : 'No'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `BeachFlow_Export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="py-6 space-y-6"
    >
      <div className="flex items-center mb-2">
        <button onClick={() => navigate('shoreline')} className="p-2 text-primary hover:bg-primary-container/20 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-bold ml-2">Impostazioni</h2>
      </div>

      <div className="space-y-3">
        <button 
          onClick={() => navigate('schedule-settings')}
          className="w-full bg-white p-6 rounded-3xl border border-surface-variant flex items-center justify-between text-left group active:scale-[0.98] transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center transition-colors group-hover:bg-orange-100">
              <Calendar size={24} />
            </div>
            <div>
              <p className="font-bold">Orario Estivo</p>
              <p className="text-sm text-on-surface-variant">Orari turni e giorni attivi</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-on-surface-variant" />
        </button>

        <button 
          onClick={() => navigate('nfc-config')}
          className="w-full bg-white p-6 rounded-3xl border border-surface-variant flex items-center justify-between text-left group active:scale-[0.98] transition-all opacity-40 grayscale"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center transition-colors group-hover:bg-blue-100">
              <Nfc size={24} />
            </div>
            <div>
              <p className="font-bold">Configurazione NFC</p>
              <p className="text-sm text-on-surface-variant">Associa ombrelloni o cabine (Hardware richiesto)</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-on-surface-variant" />
        </button>

        <div className="h-px bg-surface-variant my-2 mx-4" />

        <button 
          onClick={exportToCSV}
          className="w-full bg-white p-6 rounded-3xl border border-surface-variant flex items-center justify-between text-left group active:scale-[0.98] transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-500 flex items-center justify-center transition-colors group-hover:bg-green-100">
              <Download size={24} />
            </div>
            <div>
              <p className="font-bold">Esporta Dati (CSV)</p>
              <p className="text-sm text-on-surface-variant">Scarica lo storico dei tuoi turni</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-on-surface-variant" />
        </button>

        <button 
          onClick={logOut}
          className="w-full bg-red-50 p-6 rounded-3xl border border-red-100 flex items-center justify-between text-left group active:scale-[0.98] transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-red-500 shadow-sm flex items-center justify-center">
              <LogOut size={24} />
            </div>
            <div>
              <p className="font-bold text-red-700">Disconnetti</p>
              <p className="text-sm text-red-600/60">Esci dal tuo account</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-red-300" />
        </button>
      </div>
    </motion.div>
  );
};
