import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Award, Target, Eye } from 'lucide-react';
import {
  CREDENTIAL_CARDS,
  DOCTOR_BIO,
  TEAM_MEMBERS,
  WELCOME_DATA,
  WHY_US_ITEMS,
} from '../data/siteData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const PageBanner: React.FC<{ eyebrow: string; title: string; subtitle: string }> = ({
  eyebrow,
  title,
  subtitle,
}) => (
  <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
    <div className="max-w-7xl mx-auto">
      <p className="text-xs font-medium text-white/80 mb-2">{eyebrow}</p>
      <h1 className="font-display text-4xl sm:text-5xl text-white">{title}</h1>
      <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl">{subtitle}</p>
    </div>
  </div>
);

export const AboutUsPage: React.FC = () => (
  <div>
    <PageBanner
      eyebrow="About Practice"
      title="Dr. Manoj Agarwala & M A Skin Clinic"
      subtitle="Holistic dermatology, trichology, and aesthetic cosmetology in Raipur"
    />
    <section className="py-16 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5">
        <img
          src={DOCTOR_BIO.image}
          alt={DOCTOR_BIO.name}
          className="w-full h-96 object-cover object-top rounded-2xl border border-stone-900/8"
        />
      </div>
      <div className="lg:col-span-7 space-y-4">
        <h2 className="font-display text-3xl sm:text-4xl text-[#1c1917]">{DOCTOR_BIO.name}</h2>
        <p className="text-sm font-medium text-[#5e2348]">{DOCTOR_BIO.title}</p>
        <p className="text-[#5c544e] leading-relaxed">{DOCTOR_BIO.bio}</p>
        <p className="text-[#5c544e] leading-relaxed">{WELCOME_DATA.body}</p>
        <div className="pt-3">
          <Link
            to="/appointment"
            className="inline-block brand-gradient brand-gradient-hover text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-all"
          >
            Book consultation
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export const VisionMissionPage: React.FC = () => (
  <div>
    <PageBanner
      eyebrow="Philosophy"
      title="Vision & Mission"
      subtitle="Evidence-based, ethical, and compassionate dermatological care for every patient"
    />
    <section className="py-16 max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-8 rounded-2xl border border-stone-900/8">
        <Eye className="w-6 h-6 text-[#5e2348] stroke-[1.5] mb-4" />
        <h2 className="font-display text-3xl text-[#1c1917] mb-3">Our Vision</h2>
        <p className="text-sm text-[#5c544e] leading-relaxed">
          To be Chhattisgarh&apos;s most trusted superspeciality centre for dermatology, hair
          restoration, and aesthetic medicine—combining global clinical standards with personalized,
          ethical care.
        </p>
      </div>
      <div className="bg-white p-8 rounded-2xl border border-stone-900/8">
        <Target className="w-6 h-6 text-[#5e2348] stroke-[1.5] mb-4" />
        <h2 className="font-display text-3xl text-[#1c1917] mb-3">Our Mission</h2>
        <p className="text-sm text-[#5c544e] leading-relaxed">
          To address the root cause of skin and hair conditions using US-FDA approved technologies,
          time-tested medical protocols, and transparent patient education.
        </p>
      </div>
    </section>
  </div>
);

export const WhyUsPage: React.FC = () => (
  <div>
    <PageBanner
      eyebrow="Clinical Standards"
      title="Why Choose M A Clinic"
      subtitle="Nine pillars that guide patient care at M A Skin & Hair Superspeciality Clinic"
    />
    <section className="py-16 max-w-4xl mx-auto px-5 sm:px-8">
      <div className="bg-white rounded-2xl border border-stone-900/8 divide-y divide-stone-900/8">
        {WHY_US_ITEMS.map((item, idx) => (
          <div key={item} className="flex items-center gap-4 p-5">
            <span className="text-xs text-[#8a817a] tabular-nums w-6">0{idx + 1}</span>
            <Check className="w-4 h-4 text-[#2e6f5e] shrink-0 stroke-[1.75]" />
            <span className="text-sm font-medium text-[#1c1917]">{item}</span>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const OurTeamPage: React.FC = () => {
  useDocumentMeta(
    'Our Team | M A Skin & Hair Superspeciality Clinic',
    'Meet Dr. Manoj Agarwala and the clinical aesthetics, laser, and patient care team in Raipur.',
  );

  return (
    <div>
      <PageBanner
        eyebrow="Clinical Leadership"
        title="Team At M A"
        subtitle="Led by Dr. Manoj Agarwala (MBBS, MD — CMC Vellore) and accredited clinical specialists"
      />
      <section className="py-16 max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="bg-white border border-purple-100 rounded-2xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xs">
          <div className="md:col-span-4">
            <img
              src={DOCTOR_BIO.image}
              alt={DOCTOR_BIO.name}
              className="w-full h-80 object-cover object-top rounded-xl"
            />
          </div>
          <div className="md:col-span-8 space-y-4">
            <h2 className="font-display text-3xl text-[#221b24]">{DOCTOR_BIO.name}</h2>
            <p className="text-sm font-medium text-[#8b2c80]">{DOCTOR_BIO.title}</p>
            <p className="text-[#544b57] text-sm leading-relaxed">{DOCTOR_BIO.bio}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-purple-100">
              {CREDENTIAL_CARDS.map((c) => (
                <div key={c.id} className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[#221b24] font-semibold text-xs uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5 text-[#8b2c80] stroke-[1.5]" />
                    <span>{c.title}</span>
                  </div>
                  <ul className="text-xs text-[#544b57] space-y-1">
                    {c.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-purple-100 rounded-2xl overflow-hidden shadow-xs"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-56 object-cover object-top"
              />
              <div className="p-5 space-y-1.5">
                <p className="text-xs font-medium text-[#df3b78]">{member.role}</p>
                <h3 className="font-display text-2xl text-[#221b24]">{member.name}</h3>
                <p className="text-[11px] font-medium text-[#8b2c80]">{member.credentials}</p>
                <p className="text-xs text-[#544b57] leading-relaxed pt-1">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
