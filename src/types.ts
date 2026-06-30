export type Screen = 'shoreline' | 'stats' | 'log' | 'settings' | 'nfc-config' | 'nfc-history' | 'schedule-settings' | 'success';

export interface NfcDevice {
  id: string;
  name: string;
  uid: string;
  type: 'umbrella' | 'cabin' | 'service';
  lastConfigured: string;
}

export interface Shift {
  id: string;
  date: string;
  time: string;
  duration: string;
  amount: string;
  rate: string;
  status: 'paid' | 'pending';
}

export interface DayNote {
  date: string; // YYYY-MM-DD
  text: string;
  hasAudio?: boolean;
  hasImages?: boolean;
}

export interface LogEntry {
  date: string;
  start: string;
  end: string;
  isPaid: boolean;
  notes?: string;
  isWorked: boolean;
  customAmount?: number;
  isRainedOut?: boolean;
  isSick?: boolean;
}

export interface Weather {
  temp: number;
  condition: string;
  pressure: number;
}
