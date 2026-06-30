import React from 'react';
import { motion } from 'motion/react';
import { Settings, Clock, Wallet, BarChart2, ChevronLeft, ChevronRight, Bookmark, CheckCircle, AlertCircle, Calendar, Plus } from 'lucide-react';
import { getWeekDays, calculateHours, parseDateKey } from '../utils/helpers';
import { Screen, LogEntry } from '../types';

interface StatsProps {
  navigate: (screen: Screen) => void;
  weekOffset: number;
  setWeekOffset: React.Dispatch<React.SetStateAction<number>>;
  handleDayClick: (date: Date) => void;
  hasNote: (date: Date) => boolean;
  logs: LogEntry[];
}

export const Stats = ({ 
  navigate, 
  weekOffset, 
  setWeekOffset, 
  handleDayClick, 
  hasNote,
  logs
}: StatsProps) => {
  const weekDays = getWeekDays(new Date(new Date().getTime() + weekOffset * 7 * 24 * 60 * 60 * 1000));
  
  // Stats Calculation
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const getEarnings = (log: LogEntry) => {
    if (log.isRainedOut) return 0;
    if (log.isSick) return 0;
    try {
      const d = parseDateKey(log.date);
      const m = d.getMonth(); // 4 = May, 5 = June
      const dateNum = d.getDate();
      const isRetro = (m === 4 || m === 5) && !(m === 4 && (dateNum === 1 || dateNum === 2 || dateNum === 3));
      
      if (isRetro) {
        const hours = calculateHours(log.start, log.end);
        return hours * 10;
      }
    } catch (e) {
      console.error("Error calculating earnings", e);
    }
    if (log.customAmount !== undefined) return log.customAmount;
    return 50; // Tariffa fissa standard di 50€ per turno
  };

  const currentMonthLogs = logs.filter(l => {
    const d = parseDateKey(l.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear && l.isWorked;
  });

  // Divisione delle ore lavorate richieste dall'utente:
  // 1. Ore del mese corrente
  const totalMonthHours = currentMonthLogs.reduce((acc, l) => acc + calculateHours(l.start, l.end), 0);
  // 2. Ore totali lavorate dall'inizio
  const totalHoursAllTime = logs.filter(l => l.isWorked).reduce((acc, l) => acc + calculateHours(l.start, l.end), 0);
  // 3. Ore lavorate nei giorni che sono ancora da pagare
  const totalHoursPendingPayment = logs.filter(l => l.isWorked && !l.isPaid).reduce((acc, l) => acc + calculateHours(l.start, l.end), 0);
  
  // Total Earned = Paid entries
  const totalEarned = logs.filter(l => l.isWorked && l.isPaid).reduce((acc, l) => acc + getEarnings(l), 0);
  // Pending = Not Paid entries
  const pendingLogs = logs.filter(l => l.isWorked && !l.isPaid);
  const totalPending = pendingLogs.reduce((acc, l) => acc + getEarnings(l), 0);
  const pendingShiftsCount = pendingLogs.length;

  const sortedLogs = logs
    .filter(l => l.isWorked || l.isRainedOut || l.isSick)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="py-6 space-y-8"
    >
      <div className="flex justify-end items-center px-2">
        <button onClick={() => navigate('settings')} className="p-2 text-primary hover:bg-primary-container/20 rounded-full transition-colors">
          <Settings size={22} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="space-y-3">
        {/* Card Ore Lavoro */}
        <div className="bg-white p-5 rounded-3xl border border-surface-variant space-y-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Ore Lavoro Mese</p>
              <p className="text-2xl font-bold text-blue-600">{totalMonthHours.toFixed(1)}h</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
            <div className="bg-slate-50/50 p-2.5 rounded-2xl border border-slate-100">
              <span className="text-on-surface-variant font-medium block mb-0.5">Lavorate Totali</span>
              <span className="text-sm font-bold text-slate-700">{totalHoursAllTime.toFixed(1)}h</span>
            </div>
            <div className="bg-red-50/35 p-2.5 rounded-2xl border border-red-50">
              <span className="text-red-600 font-medium block mb-0.5">Da Pagare</span>
              <span className="text-sm font-bold text-red-600">{totalHoursPendingPayment.toFixed(1)}h</span>
            </div>
          </div>
        </div>

        {/* Card Incassato Ad Oggi */}
        <div className="bg-secondary-container p-5 rounded-3xl flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center text-on-secondary-container">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-on-secondary-container opacity-80 uppercase tracking-wider">Incassato Ad Oggi</p>
            <p className="text-2xl font-bold text-on-secondary-container">€{totalEarned.toFixed(0)}</p>
          </div>
        </div>

        {/* Card Da Incassare con indicatore Turni in Piccolo */}
        <div className="bg-red-50 p-5 rounded-3xl flex items-center gap-4 border border-red-100 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500">
            <BarChart2 size={24} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-xs font-bold text-red-600 uppercase tracking-wider">Da Incassare</p>
              {pendingShiftsCount > 0 && (
                <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2.5 py-0.5 rounded-full border border-red-200">
                  {pendingShiftsCount} {pendingShiftsCount === 1 ? 'turno' : 'turni'}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-red-700">€{totalPending.toFixed(0)}</p>
          </div>
        </div>
      </div>

      {/* Weekly Calendar Progress */}
      <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-surface-variant">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => setWeekOffset(prev => prev - 1)} className="p-2 hover:bg-surface-variant rounded-full transition-colors"><ChevronLeft size={20} /></button>
          <h3 className="font-bold whitespace-nowrap text-[14px] text-slate-800">Settimana del {weekDays[0].toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}</h3>
          <button onClick={() => setWeekOffset(prev => prev + 1)} className="p-2 hover:bg-surface-variant rounded-full transition-colors"><ChevronRight size={20} /></button>
        </div>
        
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
          {weekDays.map((day, i) => {
            const isToday = day.toDateString() === new Date().toDateString();
            const notePresent = hasNote(day);
            return (
              <button 
                key={i} 
                onClick={() => handleDayClick(day)}
                className="flex flex-col items-center group active:scale-95 transition-transform"
              >
                <div className={`w-1.5 h-1.5 rounded-full mb-1.5 ${isToday ? 'bg-primary' : 'bg-slate-300'}`} />
                <div className={`w-full aspect-[3/4] rounded-2xl flex flex-col items-center justify-center p-2 shadow-sm border-t-4 relative transition-colors ${isToday ? 'bg-primary-container/20 border-primary' : 'bg-surface-container-low border-slate-200 hover:bg-surface-variant'}`}>
                  <span className="text-[9px] font-bold uppercase opacity-60">{day.toLocaleDateString('it-IT', { weekday: 'short' })}</span>
                  <span className="text-sm font-bold">{day.getDate()}</span>
                  
                  {notePresent && (
                    <div className="absolute top-1 right-1.5 text-primary">
                      <Bookmark size={11} fill="currentColor" fillOpacity={0.2} />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent History */}
      <section className="space-y-4">
        <h3 className="text-md font-bold px-2 text-slate-800 tracking-tight">Storico Recente</h3>
        <div className="space-y-3">
          {sortedLogs.slice(0, 15).map((log) => {
            const earnings = getEarnings(log);
            const isPenalized = log.customAmount === 30 && log.date === '2026-04-25';
            const isSick = log.isSick;
            const isRainedOut = log.isRainedOut;
            
            return (
              <div key={log.date} className={`bg-white p-4 rounded-[1.5rem] border flex items-center gap-4 ${isPenalized ? 'border-red-200 bg-red-50/30' : isRainedOut ? 'border-blue-100 bg-blue-50/20' : isSick ? 'border-red-200 bg-red-50/10' : 'border-surface-variant'}`}>
                <div className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  isRainedOut ? 'bg-blue-100 text-blue-600' :
                  isSick ? 'bg-red-100 text-red-600' :
                  log.isPaid ? (isPenalized ? 'bg-red-100 text-red-600' : 'bg-green-50 text-green-600') : 
                  'bg-orange-50 text-orange-500'
                }`}>
                  {isRainedOut ? <BarChart2 size={18} className="rotate-90" /> : 
                   isSick ? <Plus size={18} strokeWidth={4.5} /> :
                   log.isPaid ? (isPenalized ? <AlertCircle size={18} /> : <CheckCircle size={18} />) : 
                   <AlertCircle size={18} />}
                </div>
                <div className="flex-1">
                  <p className={`font-bold text-[14px] ${isPenalized ? 'text-red-700' : isRainedOut ? 'text-blue-700' : isSick ? 'text-red-800' : 'text-slate-800'}`}>
                    {parseDateKey(log.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}
                  </p>
                  <p className="text-xs text-on-surface-variant opacity-80">
                    {isRainedOut ? 'Cancellato per pioggia' : isSick ? 'Infortunio o malattia' : `${log.start} - ${log.end} (${calculateHours(log.start, log.end).toFixed(1)}h)`}
                  </p>
                  {(() => {
                    const d = parseDateKey(log.date);
                    const m = d.getMonth();
                    const dateNum = d.getDate();
                    const isRetro = (m === 4 || m === 5) && !(m === 4 && (dateNum === 1 || dateNum === 2 || dateNum === 3));
                    if (isRetro && !isRainedOut && !isSick) {
                      return (
                        <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[9px] font-black uppercase tracking-wider shadow-sm">
                          <Clock size={9} />
                          <span>{calculateHours(log.start, log.end).toFixed(1)}h @ 10€/h</span>
                        </div>
                      );
                    }
                    return null;
                  })()}
                  {isPenalized && (
                    <p className="text-[9px] font-bold text-red-600 mt-0.5 uppercase tracking-tighter italic">
                      Nota: Pagamento ridotto per apprendimento
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className={`font-bold text-[14px] ${isPenalized ? 'text-red-700' : isRainedOut ? 'text-blue-700/40' : isSick ? 'text-red-700/40' : 'text-slate-800'}`}>€{isRainedOut || isSick ? '0' : earnings.toFixed(0)}</p>
                  <p className={`text-[10px] font-bold uppercase ${isRainedOut ? 'text-blue-500' : isSick ? 'text-red-500' : log.isPaid ? (isPenalized ? 'text-red-500' : 'text-green-600') : 'text-orange-500'}`}>
                    {isRainedOut ? 'Pioggia' : isSick ? 'Infortunio' : log.isPaid ? (isPenalized ? 'Penalità' : 'Saldato') : 'In attesa'}
                  </p>
                </div>
              </div>
            );
          })}
          {sortedLogs.length === 0 && (
            <div className="py-20 text-center opacity-40">
              <BarChart2 size={48} className="mx-auto mb-2" />
              <p>Nessun turno registrato</p>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

