import { Shift, DayNote, LogEntry, NfcDevice } from '../types';

export const RECENT_SHIFTS: Shift[] = [
  { id: '1', date: 'Today, 4 Aug', time: '08:30 - 17:30', duration: '9h', amount: '€81.00', rate: '€9.00/hr', status: 'pending' },
  { id: '2', date: 'Sat, 3 Aug', time: '08:00 - 19:00', duration: '11h', amount: '€132.00', rate: '€12.00/hr', status: 'paid' },
  { id: '3', date: 'Thu, 1 Aug', time: '09:00 - 17:00', duration: '8h', amount: '€68.00', rate: '€8.50/hr', status: 'pending' },
];

export const INITIAL_NOTES: DayNote[] = [
  { date: '2024-08-01', text: 'Great session!', hasImages: true },
  { date: '2024-08-03', text: 'Water was cold today', hasAudio: true },
];

export const INITIAL_LOGS: LogEntry[] = [
  { date: '2024-08-01', start: '09:00', end: '17:00', isPaid: false, isWorked: true },
  { date: '2024-08-03', start: '08:00', end: '19:00', isPaid: true, isWorked: true },
];

export const NFC_HISTORY: NfcDevice[] = [
  { id: '1', name: 'Settore A - Ombrellone 12', uid: '04:D2:7A:B1:0E', type: 'umbrella', lastConfigured: '2024-08-01' },
  { id: '2', name: 'Cabina 4', uid: '04:D2:7A:B1:0F', type: 'cabin', lastConfigured: '2024-08-01' },
  { id: '3', name: 'Settore B - Ombrellone 42', uid: '04:D2:7A:B1:10', type: 'umbrella', lastConfigured: '2024-08-02' },
];
