import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Check, Clock, ShieldCheck } from 'lucide-react';
import { getTreatmentDetail } from '../data/treatmentsData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const TreatmentPage: React.FC = () => {
  const { slug = 'acne' } = useParams<{ slug: string }>();
  const detail = getTreatmentDetail(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useDocumentMeta(
    `${detail.title} | M A Skin & Hair Superspeciality Clinic`,
    detail.summary,
  );

  return (
    <div>
      <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-medium text-white/80 mb-2">{detail.category}</p>
          <h1 className="font-display text-4xl sm:text-5xl text-white">{detail.title}</h1>
          <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl">{detail.summary}</p>
        </div>
      </div>

      <section className="py-14 max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-purple-100 rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-2xl text-[#221b24]">Common Causes &amp; Triggers</h2>
            <ul className="space-y-2 text-sm text-[#544b57]">
              {detail.causes.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#df3b78] mt-2 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#fcf2fa]/70 border border-purple-100 rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-2xl text-[#221b24]">Clinical Protocol</h2>
            <ul className="space-y-2 text-sm text-[#544b57]">
              {detail.protocol.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#8b2c80] shrink-0 mt-0.5 stroke-[2]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-purple-100 rounded-xl p-5 flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#8b2c80] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8b2c80]">
                Typical Timeline
              </p>
              <p className="text-sm text-[#544b57] mt-1">{detail.sessions}</p>
            </div>
          </div>

          <div className="bg-white border border-purple-100 rounded-xl p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2e6f5e] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2e6f5e]">
                Post-Treatment Care
              </p>
              <p className="text-sm text-[#544b57] mt-1">{detail.aftercare}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[#221b24] uppercase tracking-wider">
            Clinical Questions
          </h3>
          {detail.faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-purple-100 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-[#221b24] hover:bg-[#fcf2fa]/50 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8b2c80] transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-sm text-[#544b57] leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        <div className="pt-2">
          <Link
            to="/appointment"
            className="inline-block brand-gradient brand-gradient-hover text-white text-sm font-medium px-6 py-3 rounded-lg transition-all"
          >
            Book consultation for {detail.title}
          </Link>
        </div>
      </section>
    </div>
  );
};
