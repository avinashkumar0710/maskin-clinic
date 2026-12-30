import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';

const EDITORIAL_HERO_COPY = [
  {
    tag: 'Laser Suite',
    eyebrow: 'US-FDA Approved Laser · Raipur',
    headlineLead: 'Painless laser hair reduction with ',
    headlineAccent: 'clinical precision',
    sub: 'Dermatologist-supervised protocols tailored for Indian skin tones.',
  },
  {
    tag: 'Acne & Scars',
    eyebrow: 'Acne & Scar Programme',
    headlineLead: 'Clear active acne and ',
    headlineAccent: 'restore smooth skin',
    sub: 'Targeted medical therapy paired with fractional resurfacing lasers.',
  },
  {
    tag: 'Bridal Glow',
    eyebrow: 'Pre-Wedding Dermatology',
    headlineLead: 'Radiant, healthy skin for ',
    headlineAccent: 'your wedding day',
    sub: 'Dermatologist-approved facials, peels, and laser toning.',
  },
  {
    tag: 'Hair & Scalp',
    eyebrow: 'Trichology & Hair Restoration',
    headlineLead: 'Evidence-based care for ',
    headlineAccent: 'lasting hair density',
    sub: 'Digital hair imaging and PRP therapy by Dr. Manoj Agarwala.',
  },
  {
    tag: 'Aesthetics',
    eyebrow: 'Medical Aesthetics',
    headlineLead: 'Subtle rejuvenation for ',
    headlineAccent: 'confident skin',
    sub: 'Customized prescriptions and non-surgical skin vitality care.',
  },
];

export const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[current];
  const copy = EDITORIAL_HERO_COPY[current];

  return (
    <section
      className="relative overflow-hidden text-white pt-8 pb-10 sm:pt-10 sm:pb-12"
      style={{
        background:
          'linear-gradient(125deg, #301638 0%, #6d1f64 38%, #8b2c80 72%, #b82274 100%)',
      }}
    >
      <div className="relative z-10 max-w-[1440px] mx-auto pl-5 sm:pl-8 lg:pl-10 pr-5 sm:pr-8 lg:pr-0 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Compact Text Column */}
          <div className="lg:col-span-5 space-y-5 lg:pr-4">
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 backdrop-blur-sm rounded-full px-3.5 py-1 text-xs font-medium text-white">
              <span className="w-2 h-2 rounded-full bg-[#ff5c97]" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-white leading-[1.06] tracking-tight">
              {copy.headlineLead}
              <span className="italic text-[#ff9ec4]">{copy.headlineAccent}</span>
            </h1>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-md">
              {copy.sub}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/appointment"
                className="bg-[#df3b78] hover:bg-[#c52d66] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg"
              >
                Book consultation
              </Link>
              <Link
                to={slide.knowMoreTo}
                className="inline-flex items-center gap-1.5 bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors"
              >
                <span>Explore treatment</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </Link>
            </div>
          </div>

          {/* Right Wide Image Stretched to Right Edge */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl lg:rounded-r-none overflow-hidden h-[300px] sm:h-[380px] lg:h-[440px] shadow-2xl border border-white/20 lg:border-r-0 bg-[#301638]">
              <img
                key={slide.id}
                src={slide.image}
                alt={`${copy.headlineLead}${copy.headlineAccent}`}
                className="w-full h-full object-cover object-center transition-opacity duration-500"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(48,22,56,0.35) 0%, rgba(48,22,56,0.08) 35%, rgba(48,22,56,0.45) 100%)',
                }}
              />

              {/* Top-Right Rating Pill */}
              <div className="absolute top-4 right-4 sm:right-6 bg-[#301638]/85 backdrop-blur-md border border-white/20 rounded-xl px-3.5 py-2 flex items-center gap-2 text-xs">
                <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                <span className="font-semibold text-white">4.9</span>
                <span className="text-white/75">Practo &amp; Google</span>
              </div>

              {/* Bottom Caption & Slide Controls */}
              <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 flex items-center justify-between gap-3">
                <div className="bg-white/95 backdrop-blur-md text-[#221b24] rounded-xl px-4 py-2.5 shadow-md">
                  <p className="text-xs font-bold text-[#8b2c80]">
                    Dr. Manoj Agarwala · MBBS, MD (CMC Vellore)
                  </p>
                  <p className="text-[11px] text-[#544b57]">
                    Geeta Nagar, Choubey Colony, Raipur
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-lg bg-[#301638]/80 hover:bg-[#301638] border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-lg bg-[#301638]/80 hover:bg-[#301638] border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[1.75]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlighted Slide Selector Strip */}
        <div className="lg:pr-10 grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-4 border-t border-white/15">
          {EDITORIAL_HERO_COPY.map((item, idx) => {
            const active = idx === current;
            return (
              <button
                key={item.tag}
                type="button"
                onClick={() => setCurrent(idx)}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#221b24] border-white shadow-md'
                    : 'bg-white/8 text-white/80 border-white/12 hover:bg-white/15 hover:text-white'
                }`}
              >
                <span
                  className={`block text-[10px] font-semibold tabular-nums ${
                    active ? 'text-[#df3b78]' : 'text-[#ff9ec4]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="block text-xs font-semibold truncate mt-0.5">{item.tag}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
