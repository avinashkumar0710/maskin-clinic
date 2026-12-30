import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { HeroCarousel } from '../components/HeroCarousel';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  BEFORE_AFTER_ROWS,
  CLINIC_INFO,
  CREDENTIAL_CARDS,
  DOCTOR_BIO,
  MEDIA_MENTIONS,
  SERVICES_IMAGES,
  WELCOME_DATA,
  WHY_US_ITEMS,
} from '../data/siteData';

const SERVICE_CATEGORIES = [
  {
    id: 'dermatology',
    title: 'General Dermatology',
    to: '/treatment/acne',
    summary:
      'Medical diagnosis and root-cause management for chronic and acute skin, nail, and autoimmune dermatological conditions.',
    treatments: ['Acne & Scars', 'Psoriasis', 'Vitiligo', 'Melasma', 'Eczema', 'Rosacea'],
  },
  {
    id: 'aesthetics',
    title: 'Aesthetics',
    to: '/treatment/chemical-peels',
    summary:
      'Subtle, non-surgical facial rejuvenation and skin brightening protocols designed for natural, healthy radiance.',
    treatments: ['Chemical Peels', 'Laser Toning', 'Carbon Peel', 'Vampire Facial', 'Botox & Fillers', 'HIFU'],
  },
  {
    id: 'laser',
    title: 'Laser Treatments',
    to: '/treatment/laser-hair-reduction',
    summary:
      'US-FDA approved laser platforms calibrated for Indian skin types—covering hair reduction, resurfacing, and tattoo removal.',
    treatments: ['Laser Hair Reduction', 'Skin Rejuvenation', 'Acne Scar Resurfacing', 'Tattoo Removal'],
  },
  {
    id: 'surgery',
    title: 'Dermatological Surgery',
    to: '/treatment/radiofrequency-ablation',
    summary:
      'Sterile minor surgical procedures performed with precision for mole removal, vitiligo grafting, nail surgery, and scar revision.',
    treatments: ['Vitiligo Surgery', 'RF Ablation', 'Cryotherapy', 'Mole & Wart Removal', 'Nail Surgery', 'Ear Lobe Repair'],
  },
];

export const HomePage: React.FC = () => {
  useDocumentMeta(
    'M A Skin & Hair Superspeciality Clinic | Dr. Manoj Agarwala, Raipur',
    'Evidence-based dermatology, hair restoration, US-FDA approved laser treatments, and aesthetic surgery in Raipur.',
  );

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeResultIdx, setActiveResultIdx] = useState(0);

  const activeService = SERVICE_CATEGORIES[activeServiceIdx];
  const activeResult = BEFORE_AFTER_ROWS[activeResultIdx];

  return (
    <main>
      {/* 1. Asymmetric Editorial Hero */}
      <HeroCarousel />

      {/* 2. Principal Dermatologist & Credentials */}
      <section className="bg-white border-b border-purple-100 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-[#fcf2fa] border border-purple-100 aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-sm">
                <img
                  src={DOCTOR_BIO.image}
                  alt={DOCTOR_BIO.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium text-[#8b2c80]">Principal Dermatologist</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#221b24] leading-tight">
                {DOCTOR_BIO.name}
              </h2>
              <p className="text-sm font-medium text-[#df3b78]">{DOCTOR_BIO.title}</p>
              <p className="text-base text-[#544b57] leading-relaxed max-w-2xl">
                {DOCTOR_BIO.bio}
              </p>

              <div className="pt-2">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8b2c80] hover:text-[#6d1f64] transition-colors"
                >
                  <span>Read full clinical biography</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Link>
              </div>

              {/* 3-Column Credential Ledger */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-8 mt-6 border-t border-purple-100">
                {CREDENTIAL_CARDS.map((card) => (
                  <div
                    key={card.id}
                    className={`p-4 rounded-xl border ${
                      card.highlighted
                        ? 'brand-gradient text-white border-transparent shadow-sm'
                        : 'bg-[#fcf2fa]/60 text-[#221b24] border-purple-100'
                    }`}
                  >
                    <h3
                      className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                        card.highlighted ? 'text-white' : 'text-[#8b2c80]'
                      }`}
                    >
                      {card.title}
                    </h3>
                    <ul
                      className={`space-y-1.5 text-xs leading-relaxed ${
                        card.highlighted ? 'text-white/90' : 'text-[#544b57]'
                      }`}
                    >
                      {card.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Clinic Philosophy & Tabbed Services Directory */}
      <section className="brand-gradient-soft py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-medium text-[#8b2c80]">Clinical Scope</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#221b24] leading-tight">
                A 360-degree approach to skin, hair, and aesthetic medicine
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#544b57] leading-relaxed">{WELCOME_DATA.body}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive 4-Category Selector */}
            <div className="lg:col-span-5 space-y-2.5">
              {SERVICE_CATEGORIES.map((srv, idx) => {
                const active = idx === activeServiceIdx;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      active
                        ? 'brand-gradient text-white border-transparent shadow-sm'
                        : 'bg-white/80 border-purple-100 text-[#221b24] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          active ? 'text-white/80' : 'text-[#8b2c80]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-base font-medium">{srv.title}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 stroke-[1.5] ${
                        active ? 'text-white' : 'text-[#8b2c80]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Active Service Detail Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="text-xs font-medium text-[#df3b78] tabular-nums">
                    Department 0{activeServiceIdx + 1}
                  </p>
                  <h3 className="font-display text-3xl text-[#221b24]">{activeService.title}</h3>
                  <p className="text-sm text-[#544b57] leading-relaxed">{activeService.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeService.treatments.map((t) => (
                      <span
                        key={t}
                        className="text-xs text-[#8b2c80] bg-[#fcf2fa] border border-purple-100 px-2.5 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={activeService.to}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8b2c80] hover:text-[#6d1f64]"
                >
                  <span>View {activeService.title.toLowerCase()}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                </Link>
              </div>

              <div className="md:col-span-6 min-h-[260px] bg-[#fcf2fa]">
                <img
                  src={SERVICES_IMAGES[activeServiceIdx].src}
                  alt={SERVICES_IMAGES[activeServiceIdx].caption}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Clinical Results Studio (Tabbed Before & After) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-purple-100">
            <div>
              <p className="text-xs font-medium text-[#df3b78] mb-2">Clinical Outcomes</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#221b24]">
                Before &amp; after comparison
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {BEFORE_AFTER_ROWS.map((row, idx) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setActiveResultIdx(idx)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeResultIdx === idx
                      ? 'brand-gradient text-white shadow-xs'
                      : 'bg-[#fcf2fa] border border-purple-100 text-[#8b2c80] hover:bg-purple-100/60'
                  }`}
                >
                  {row.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                key={activeResult.id}
                title={activeResult.title}
                beforeImage={activeResult.beforeImage}
                afterImage={activeResult.afterImage}
                beforeFilter={activeResult.beforeFilter}
                afterFilter={activeResult.afterFilter}
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#8b2c80] tabular-nums">
                Case Study 0{activeResultIdx + 1} / 0{BEFORE_AFTER_ROWS.length}
              </p>
              <h3 className="font-display text-3xl text-[#221b24]">{activeResult.title}</h3>
              <p className="text-sm sm:text-base text-[#544b57] leading-relaxed">
                {activeResult.description}
              </p>
              <div className="pt-2">
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8b2c80] hover:text-[#6d1f64]"
                >
                  <span>Schedule an evaluation</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Clinical Standards & Verified Booking Platforms */}
      <section className="brand-gradient-soft border-y border-purple-100 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#8b2c80] mb-2">Practice Standards</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#221b24]">
                Why patients trust M A Skin &amp; Hair Clinic
              </h2>
            </div>

            <div className="divide-y divide-purple-200/60 border-t border-purple-200/60">
              {WHY_US_ITEMS.map((item, idx) => (
                <div key={item} className="py-3.5 flex items-center gap-4">
                  <span className="text-xs text-[#8b2c80] tabular-nums w-6">0{idx + 1}</span>
                  <Check className="w-4 h-4 text-[#df3b78] shrink-0 stroke-[2]" />
                  <span className="text-sm font-medium text-[#221b24]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-purple-100 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#df3b78] mb-1">Appointments &amp; Reviews</p>
              <h3 className="font-display text-3xl text-[#221b24]">Verified on major platforms</h3>
              <p className="text-sm text-[#544b57] mt-2">
                Book directly through our clinic calendar or view patient reviews on Practo,
                Justdial, and Google Maps.
              </p>
            </div>

            <div className="space-y-2.5">
              {CLINIC_INFO.platforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between bg-[#fcf2fa]/60 border border-purple-100 hover:border-[#8b2c80] rounded-xl px-4 py-3.5 transition-colors"
                >
                  <span className="text-sm font-semibold text-[#8b2c80]">{platform.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8b2c80] stroke-[1.5]" />
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <Link
                to="/appointment"
                className="flex-1 text-center brand-gradient brand-gradient-hover text-white text-sm font-medium py-2.5 rounded-lg transition-all shadow-xs"
              >
                Book clinic slot
              </Link>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#25d366]/10 border border-[#25d366]/30 hover:bg-[#25d366]/20 text-[#15803d] text-sm font-medium py-2.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Media Mentions */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs font-medium text-[#7c7180] uppercase tracking-wider">
              Featured in Regional &amp; National Media
            </p>
            <Link to="/gallery" className="text-xs font-medium text-[#8b2c80] hover:underline">
              View press gallery
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {MEDIA_MENTIONS.map((media) => (
              <Link
                key={media.name}
                to="/gallery"
                className="bg-[#fcf2fa]/50 border border-purple-100 hover:border-[#8b2c80] rounded-xl p-4 flex flex-col justify-between h-24 transition-colors"
              >
                <span className="text-[10px] font-medium text-[#df3b78] uppercase tracking-wider">
                  {media.subtitle}
                </span>
                <span className="text-xs font-semibold text-[#221b24] leading-snug">
                  {media.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
