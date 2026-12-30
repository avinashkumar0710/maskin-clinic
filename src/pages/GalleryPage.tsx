import React, { useState } from 'react';

const CATEGORIES = ['All', 'Clinic', 'Before/After', 'Patients', 'Events', 'Media Mentions'] as const;

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Clinic',
    title: 'Modern Laser & Cosmetology Suite',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    category: 'Before/After',
    title: 'Acne Scar Reduction Progress',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    category: 'Patients',
    title: 'Pre-Wedding Skin Rejuvenation',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    category: 'Clinic',
    title: 'US-FDA Approved Laser Equipment',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    category: 'Events',
    title: 'Dermatology Awareness Workshop, Raipur',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    category: 'Media Mentions',
    title: 'Featured in Raipur Lifestyle Magazine & Hitavada',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
  },
];

export const GalleryPage: React.FC = () => {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    active === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === active);

  return (
    <div>
      <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-medium text-white/80 mb-2">Visual Archive</p>
          <h1 className="font-display text-4xl sm:text-5xl text-white">Clinical Gallery</h1>
          <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl">
            Clinic facilities, clinical outcomes, community events, and media mentions
          </p>
        </div>
      </div>

      <section className="py-14 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                active === cat
                  ? 'brand-gradient text-white'
                  : 'bg-[#fcf2fa] border border-purple-100 text-[#8b2c80] hover:bg-purple-100/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl overflow-hidden border border-stone-900/8"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#f3efe9]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-medium text-[#5e2348]">{item.category}</span>
                <h3 className="text-sm font-medium text-[#1c1917] mt-1">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
