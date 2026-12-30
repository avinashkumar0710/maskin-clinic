import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/siteData';
import {
  getAppointments,
  isSlotBooked,
  saveAppointment,
  type AppointmentRecord,
} from '../services/clinicStorage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const DATES = ['Today', 'Tomorrow', 'Thu, Jan 1', 'Fri, Jan 2', 'Sat, Jan 3', 'Sun, Jan 4'];

const SLOTS = {
  Morning: ['10:00 AM', '10:15 AM', '10:30 AM', '10:45 AM', '11:00 AM', '11:15 AM', '11:30 AM', '11:45 AM'],
  Afternoon: ['12:30 PM', '01:00 PM', '01:15 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM'],
  Evening: ['04:30 PM', '04:45 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:15 PM', '06:30 PM'],
};

export const AppointmentPage: React.FC = () => {
  useDocumentMeta(
    'Book Appointment | M A Skin & Hair Superspeciality Clinic, Raipur',
    'Schedule a 15-minute dermatology, hair, or laser consultation with Dr. Manoj Agarwala in Raipur.',
  );

  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<AppointmentRecord | null>(null);
  const [recentBookings, setRecentBookings] = useState<AppointmentRecord[]>(() => getAppointments());

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !name.trim() || !phone.trim()) return;
    if (isSlotBooked(selectedDate, selectedSlot)) return;

    const record = saveAppointment({
      date: selectedDate,
      slot: selectedSlot,
      name: name.trim(),
      phone: phone.trim(),
    });
    setRecentBookings(getAppointments());
    setConfirmedRecord(record);
  };

  return (
    <div>
      <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-medium text-white/80 mb-2">Scheduling</p>
          <h1 className="font-display text-4xl sm:text-5xl text-white">Book a consultation</h1>
          <p className="text-sm sm:text-base text-white/85 mt-3">
            Select a 15-minute slot with Dr. Manoj Agarwala at M A Skin &amp; Hair Clinic, Raipur
          </p>
        </div>
      </div>

      <section className="py-14 max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        {confirmedRecord ? (
          <div className="bg-white border border-purple-100 rounded-2xl p-10 text-center max-w-xl mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10 text-[#2e6f5e] mx-auto mb-3 stroke-[1.5]" />
            <p className="text-xs font-medium text-[#8b2c80] uppercase tracking-wider mb-1">
              Ref: {confirmedRecord.id}
            </p>
            <h2 className="font-display text-3xl text-[#221b24]">Appointment Request Saved</h2>
            <p className="text-sm text-[#544b57] mt-2 leading-relaxed">
              Thank you, <strong>{confirmedRecord.name}</strong>. Your slot for{' '}
              <strong>{confirmedRecord.date}</strong> at{' '}
              <strong className="tabular-nums">{confirmedRecord.slot}</strong> is reserved. Our
              front desk will confirm via {confirmedRecord.phone}.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmedRecord(null);
                setSelectedSlot('');
                setName('');
                setPhone('');
              }}
              className="mt-6 brand-gradient text-white text-sm font-medium px-6 py-2.5 rounded-lg cursor-pointer"
            >
              Book another slot
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white border border-purple-100 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#221b24] font-medium text-sm mb-4">
                <Calendar className="w-4 h-4 text-[#8b2c80] stroke-[1.5]" />
                <span>Select date</span>
              </div>
              <div className="flex flex-wrap gap-2 pb-6 border-b border-purple-100">
                {DATES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setSelectedDate(d);
                      setSelectedSlot('');
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      selectedDate === d
                        ? 'brand-gradient text-white'
                        : 'bg-[#fcf2fa] border border-purple-100 text-[#8b2c80] hover:bg-purple-100/60'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-6">
                {Object.entries(SLOTS).map(([period, times]) => (
                  <div key={period}>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#7c7180] mb-3">
                      <Clock className="w-3.5 h-3.5 text-[#8b2c80] stroke-[1.5]" />
                      <span>{period}</span>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {times.map((t) => {
                        const booked = isSlotBooked(selectedDate, t);
                        return (
                          <button
                            key={t}
                            type="button"
                            disabled={booked}
                            onClick={() => setSelectedSlot(t)}
                            className={`py-2 px-2 rounded-lg border text-xs font-medium tabular-nums transition-all ${
                              booked
                                ? 'bg-gray-100 border-gray-200 text-gray-400 line-through cursor-not-allowed'
                                : selectedSlot === t
                                  ? 'brand-gradient text-white border-transparent cursor-pointer'
                                  : 'border-purple-100 text-[#221b24] hover:border-[#8b2c80] cursor-pointer'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <form
                onSubmit={handleBook}
                className="bg-white border border-purple-100 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-display text-2xl text-[#221b24]">Patient details</h3>
                <div>
                  <label className="block text-xs font-medium text-[#544b57] mb-1">Full name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#544b57] mb-1">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
                  />
                </div>
                <div className="text-xs text-[#544b57] bg-[#fcf2fa] p-3 rounded-lg border border-purple-100">
                  Selected: <strong className="text-[#221b24]">{selectedDate}</strong>{' '}
                  {selectedSlot ? `at ${selectedSlot}` : '(Choose a time slot)'}
                </div>
                <button
                  type="submit"
                  disabled={!selectedSlot}
                  className="w-full brand-gradient disabled:opacity-40 text-white text-sm font-medium py-2.5 rounded-lg transition-all cursor-pointer"
                >
                  Confirm appointment
                </button>
              </form>

              {recentBookings.length > 0 && (
                <div className="bg-white border border-purple-100 rounded-2xl p-5 space-y-2.5">
                  <p className="text-xs font-semibold text-[#8b2c80] uppercase tracking-wider">
                    Your Reserved Slots
                  </p>
                  {recentBookings.slice(0, 3).map((b) => (
                    <div
                      key={b.id}
                      className="text-xs text-[#544b57] flex items-center justify-between border-t border-purple-50 pt-2"
                    >
                      <span>
                        {b.date} · {b.slot}
                      </span>
                      <span className="text-[11px] font-medium text-[#2e6f5e]">{b.id}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-[#fcf2fa] border border-purple-100 rounded-2xl p-5 space-y-3">
                <p className="text-xs font-medium text-[#544b57]">Also available on</p>
                <div className="flex flex-wrap gap-2">
                  {CLINIC_INFO.platforms.map((p) => (
                    <a
                      key={p.name}
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-white border border-purple-100 text-xs font-medium text-[#8b2c80] hover:border-[#8b2c80]"
                    >
                      {p.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
