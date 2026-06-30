import { saveLogEntry, saveDayNote } from './firebaseService';
import { LogEntry, DayNote } from '../types';

const HISTORICAL_LOGS: LogEntry[] = [
  { date: '2026-04-25', start: '10:00', end: '17:00', isWorked: true, isPaid: true, customAmount: 30 },
  { date: '2026-04-26', start: '09:00', end: '18:00', isWorked: false, isPaid: false, isRainedOut: true },
  { date: '2026-05-01', start: '11:00', end: '16:00', isWorked: true, isPaid: true },
  { date: '2026-05-02', start: '11:00', end: '16:00', isWorked: true, isPaid: true },
  { date: '2026-05-03', start: '11:00', end: '16:00', isWorked: true, isPaid: true },
  { date: '2026-05-09', start: '12:00', end: '16:00', isWorked: true, isPaid: false },
  { date: '2026-05-10', start: '09:00', end: '18:00', isWorked: false, isPaid: false, isRainedOut: true },
  { date: '2026-06-13', start: '08:00', end: '14:00', isWorked: false, isPaid: false, isSick: true },
  { date: '2026-06-14', start: '08:00', end: '14:00', isWorked: false, isPaid: false, isSick: true },
  { date: '2026-06-20', start: '08:00', end: '14:00', isWorked: false, isPaid: false, isSick: true },
  { date: '2026-06-21', start: '08:00', end: '14:00', isWorked: false, isPaid: false, isSick: true },
];

const HISTORICAL_NOTES: DayNote[] = [
  { date: '2026-04-25', text: 'PAGAMENTO RIDOTTO (30€ invece di 50€): Il capo ha tagliato il compenso sostenendo scarsa performance dovuta all\'apprendimento.' },
  { date: '2026-04-26', text: 'CANCELLATO PER PIOGGIA: Niente servizio oggi.' },
  { date: '2026-05-01', text: 'Inizio stagione ufficiale.' },
  { date: '2026-05-09', text: 'Turno weekend ancora da pagare.' },
  { date: '2026-05-10', text: 'CHIUSO PER MALTEMPO: Pioggia battente.' },
  { date: '2026-06-13', text: 'INFORTUNIO O MALATTIA: Assente per infortunio o malattia.' },
  { date: '2026-06-14', text: 'INFORTUNIO O MALATTIA: Assente per infortunio o malattia.' },
  { date: '2026-06-20', text: 'INFORTUNIO O MALATTIA: Assente per infortunio o malattia.' },
  { date: '2026-06-21', text: 'INFORTUNIO O MALATTIA: Assente per infortunio o malattia.' },
];

export const importHistoricalData = async (userId: string) => {
  const hasImported = localStorage.getItem(`imported_v3_${userId}`);
  if (hasImported) return;

  console.log("Importing historical data for user:", userId);

  for (const log of HISTORICAL_LOGS) {
    await saveLogEntry(userId, log);
  }

  for (const note of HISTORICAL_NOTES) {
    await saveDayNote(userId, note);
  }

  localStorage.setItem(`imported_v3_${userId}`, 'true');
};
