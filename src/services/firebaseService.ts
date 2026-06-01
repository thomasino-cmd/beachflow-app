import { 
  collection, 
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  onSnapshot
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { LogEntry, DayNote, NfcDevice } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// User Profile
export const saveUserProfile = async (user: any) => {
  const path = `users/${user.uid}`;
  try {
    await setDoc(doc(db, path), {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || 'Beach Worker',
      photoURL: user.photoURL || ''
    });
  } catch (e) {
    handleFirestoreError(e, OperationType.WRITE, path);
  }
};

// Logs
export const subscribeToLogs = (userId: string, callback: (logs: LogEntry[]) => void) => {
  const path = `users/${userId}/logs`;
  const q = query(collection(db, path));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map(d => d.data() as LogEntry));
  }, (e) => {
    handleFirestoreError(e, OperationType.LIST, path);
  });
};

export const saveLogEntry = async (userId: string, log: LogEntry) => {
  const path = `users/${userId}/logs/${log.date}`;
  try {
    await setDoc(doc(db, path), log);
  } catch (e) {
    handleFirestoreError(e, OperationType.WRITE, path);
  }
};

// Notes
export const subscribeToNotes = (userId: string, callback: (notes: DayNote[]) => void) => {
  const path = `users/${userId}/notes`;
  const q = query(collection(db, path));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map(d => d.data() as DayNote));
  }, (e) => {
    handleFirestoreError(e, OperationType.LIST, path);
  });
};

export const saveDayNote = async (userId: string, note: DayNote) => {
  const path = `users/${userId}/notes/${note.date}`;
  try {
    await setDoc(doc(db, path), note);
  } catch (e) {
    handleFirestoreError(e, OperationType.WRITE, path);
  }
};

export const deleteDayNote = async (userId: string, date: string) => {
  const path = `users/${userId}/notes/${date}`;
  try {
    await deleteDoc(doc(db, path));
  } catch (e) {
    handleFirestoreError(e, OperationType.DELETE, path);
  }
};

// Config
export const saveScheduleSettings = async (userId: string, settings: any) => {
  const path = `users/${userId}/config/schedule`;
  try {
    await setDoc(doc(db, path), settings);
  } catch (e) {
    handleFirestoreError(e, OperationType.WRITE, path);
  }
};

export const getScheduleSettings = async (userId: string) => {
  const path = `users/${userId}/config/schedule`;
  try {
    const snap = await getDoc(doc(db, path));
    return snap.exists() ? snap.data() : null;
  } catch (e) {
    handleFirestoreError(e, OperationType.GET, path);
  }
};

// NFC Devices
export const subscribeToNfcDevices = (userId: string, callback: (devices: NfcDevice[]) => void) => {
  const path = `users/${userId}/nfcDevices`;
  const q = query(collection(db, path));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map(d => d.data() as NfcDevice));
  }, (e) => {
    handleFirestoreError(e, OperationType.LIST, path);
  });
};

export const saveNfcDevice = async (userId: string, device: NfcDevice) => {
  const path = `users/${userId}/nfcDevices/${device.id}`;
  try {
    await setDoc(doc(db, path), device);
  } catch (e) {
    handleFirestoreError(e, OperationType.WRITE, path);
  }
};
