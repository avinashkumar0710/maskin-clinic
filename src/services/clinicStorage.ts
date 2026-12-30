export interface AppointmentRecord {
  id: string;
  date: string;
  slot: string;
  name: string;
  phone: string;
  createdAt: string;
}

export interface ContactRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  concern: string;
  message: string;
  createdAt: string;
}

const KEYS = {
  appointments: 'ma_clinic_appointments',
  contacts: 'ma_clinic_contacts',
  subscribers: 'ma_clinic_subscribers',
};

function readList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function getAppointments(): AppointmentRecord[] {
  return readList<AppointmentRecord>(KEYS.appointments);
}

export function isSlotBooked(date: string, slot: string): boolean {
  return getAppointments().some((a) => a.date === date && a.slot === slot);
}

export function saveAppointment(
  data: Omit<AppointmentRecord, 'id' | 'createdAt'>,
): AppointmentRecord {
  const existing = getAppointments();
  const record: AppointmentRecord = {
    ...data,
    id: `APT-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  writeList(KEYS.appointments, [record, ...existing]);
  return record;
}

export function saveContactInquiry(
  data: Omit<ContactRecord, 'id' | 'createdAt'>,
): ContactRecord {
  const existing = readList<ContactRecord>(KEYS.contacts);
  const record: ContactRecord = {
    ...data,
    id: `MSG-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  writeList(KEYS.contacts, [record, ...existing]);
  return record;
}

export function saveNewsletterSubscriber(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  const existing = readList<string>(KEYS.subscribers);
  if (!existing.includes(normalized)) {
    writeList(KEYS.subscribers, [normalized, ...existing]);
  }
  return true;
}
