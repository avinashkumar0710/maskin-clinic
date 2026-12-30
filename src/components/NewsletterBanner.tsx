import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { saveNewsletterSubscriber } from '../services/clinicStorage';

export const NewsletterBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saveNewsletterSubscriber(email)) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="brand-gradient py-14 px-5 sm:px-8 text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-white/80 mb-2">Clinical Notes &amp; Updates</p>
          <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight">
            Receive dermatology guidance and clinic updates
          </h3>
          <p className="text-sm text-white/85 mt-2">
            Seasonal skin care protocols, hair health insights, and appointment announcements from
            Dr. Manoj Agarwala&apos;s practice.
          </p>
        </div>

        <div className="w-full max-w-md">
          {submitted ? (
            <div className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-xl px-5 py-3.5 flex items-center gap-2.5 text-sm text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Subscribed. Thank you for joining our clinic updates.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="flex-1 bg-white rounded-lg px-4 py-2.5 text-sm text-[#221b24] placeholder:text-[#7c7180] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#301638] hover:bg-[#220e29] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
