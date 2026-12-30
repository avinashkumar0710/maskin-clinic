import test from 'node:test';
import assert from 'node:assert/strict';

// Mock localStorage for Node test environment
const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => store.set(key, String(val)),
    removeItem: (key: string) => store.delete(key),
    clear: () => store.clear(),
  },
  configurable: true,
});

import {
  getAppointments,
  isSlotBooked,
  saveAppointment,
  saveContactInquiry,
  saveNewsletterSubscriber,
} from '../src/services/clinicStorage.ts';
import { getTreatmentDetail } from '../src/data/treatmentsData.ts';

test('appointment booking persists and prevents double-booking same slot', () => {
  localStorage.clear();
  assert.equal(isSlotBooked('Tomorrow', '10:30 AM'), false);

  const saved = saveAppointment({
    date: 'Tomorrow',
    slot: '10:30 AM',
    name: 'Ananya Verma',
    phone: '+91 9826100000',
  });

  assert.match(saved.id, /^APT-/);
  assert.equal(isSlotBooked('Tomorrow', '10:30 AM'), true);
  assert.equal(isSlotBooked('Tomorrow', '11:00 AM'), false);
  assert.equal(getAppointments().length, 1);
});

test('contact inquiry and newsletter subscriber persist cleanly', () => {
  localStorage.clear();
  const inquiry = saveContactInquiry({
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '9826100001',
    city: 'Raipur',
    concern: 'Acne',
    message: 'Looking for a consultation',
  });
  assert.match(inquiry.id, /^MSG-/);

  assert.equal(saveNewsletterSubscriber('  patient@example.com '), true);
  assert.equal(saveNewsletterSubscriber(''), false);
});

test('getTreatmentDetail returns specific and fallback condition details', () => {
  const acne = getTreatmentDetail('acne');
  assert.equal(acne.title, 'Acne & Acne Scars');
  assert.ok(acne.protocol.length >= 3);

  const fallback = getTreatmentDetail('ear-lobe-repair-surgery');
  assert.equal(fallback.title, 'Ear Lobe Repair Surgery');
  assert.ok(fallback.faqs.length >= 2);
});
