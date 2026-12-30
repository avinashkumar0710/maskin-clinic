import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/siteData';
import { saveContactInquiry } from '../services/clinicStorage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const ContactPage: React.FC = () => {
  useDocumentMeta(
    'Contact Us | M A Skin & Hair Superspeciality Clinic, Raipur',
    'Contact M A Skin & Hair Superspeciality Clinic at Geeta Nagar, Choubey Colony, Raipur.',
  );

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    concern: '',
    message: '',
  });
  const [sentRef, setSentRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = saveContactInquiry(form);
    setSentRef(saved.id);
    setForm({ name: '', email: '', phone: '', city: '', concern: '', message: '' });
  };

  return (
    <div>
      <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-medium text-white/80 mb-2">Get in Touch</p>
          <h1 className="font-display text-4xl sm:text-5xl text-white">Contact the Clinic</h1>
          <p className="text-sm sm:text-base text-white/85 mt-3">
            Reach out to M A Skin &amp; Hair Superspeciality Clinic, Geeta Nagar, Raipur
          </p>
        </div>
      </div>

      <section className="py-14 max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-3xl text-[#221b24]">Clinic information</h2>
          <div className="space-y-4 text-sm text-[#544b57]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#8b2c80] shrink-0 mt-1 stroke-[1.5]" />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <Phone className="w-4 h-4 text-[#8b2c80] shrink-0 stroke-[1.5]" />
              <span>
                {CLINIC_INFO.phoneDisplay} · {CLINIC_INFO.mobileDisplay}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#8b2c80] shrink-0 stroke-[1.5]" />
              <span>{CLINIC_INFO.email}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#8b2c80] shrink-0 mt-1 stroke-[1.5]" />
              <div className="space-y-1">
                {CLINIC_INFO.workingHours.map((w) => (
                  <p key={w.days}>
                    <strong className="text-[#221b24] font-medium">{w.days}:</strong>{' '}
                    <span className="tabular-nums">{w.hours}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-purple-100 shadow-xs">
          {sentRef ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-10 h-10 text-[#2e6f5e] mx-auto mb-3 stroke-[1.5]" />
              <p className="text-xs font-medium text-[#8b2c80] uppercase mb-1">Ref: {sentRef}</p>
              <h3 className="font-display text-3xl text-[#221b24]">Message Saved</h3>
              <p className="text-sm text-[#544b57] mt-2">
                Thank you for contacting M A Skin &amp; Hair Clinic. Our team will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSentRef(null)}
                className="mt-5 brand-gradient text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name *"
                className="px-4 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
              />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email address *"
                className="px-4 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
              />
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone number *"
                className="px-4 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
              />
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="City"
                className="px-4 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
              />
              <input
                type="text"
                value={form.concern}
                onChange={(e) => setForm({ ...form, concern: e.target.value })}
                placeholder="Treatment or concern"
                className="sm:col-span-2 px-4 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
              />
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Message *"
                className="sm:col-span-2 px-4 py-2.5 text-sm bg-[#fcf2fa]/40 border border-purple-100 rounded-lg focus:outline-none focus:border-[#8b2c80]"
              />
              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="brand-gradient brand-gradient-hover text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all cursor-pointer"
                >
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
