export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'restoring-balance-clinicians-pharma',
    title:
      'Restoring Balance: The Evolving Relationship Between Clinicians and Pharmaceutical Representatives',
    category: 'Clinical Perspective',
    date: 'December 2025',
    readTime: '4 min read',
    author: 'Dr. Manoj Agarwala, MD (CMC Vellore)',
    excerpt:
      'An evidence-based reflection on ethical medical practice, transparent patient care, and maintaining clinical independence in modern dermatology.',
    paragraphs: [
      'Modern dermatology evolves rapidly, with new biologics, topical molecules, and laser platforms entering clinical practice every year. While industry updates can help clinicians stay informed about newly approved formulations, prescribing decisions must always remain anchored in independent, peer-reviewed evidence.',
      'At M A Skin & Hair Superspeciality Clinic, every prescription is guided by clinical efficacy, safety profile for Indian skin types, and affordability for the patient—never promotional incentives.',
      'Transparent communication about why a specific medication or procedure is chosen builds lasting trust between dermatologist and patient.',
    ],
  },
  {
    slug: 'pre-wedding-skin-care-timeline',
    title: 'Pre-Wedding Skin Care Timeline: A Dermatologist-Approved Guide',
    category: 'Aesthetics & Skincare',
    date: 'November 2025',
    readTime: '5 min read',
    author: 'Dr. Manoj Agarwala, MD (CMC Vellore)',
    excerpt:
      'How to plan chemical peels, laser hair reduction, and customized medical facials months ahead of your wedding day for a natural, radiant glow.',
    paragraphs: [
      'Starting bridal or groom skin care 3 to 6 months before the wedding allows enough time for gentle, progressive treatments without risking last-minute irritation.',
      'At 6 months out, focus on laser hair reduction, acne control, and scar resurfacing. At 2 to 3 months out, introduce mild brightening peels and laser skin toning to even out pigmentation.',
      'In the final 2 weeks, avoid trying any brand-new active ingredients and stick to hydrating medi-facials, barrier repair, and strict daily sunscreen.',
    ],
  },
  {
    slug: 'understanding-hair-fall-root-causes',
    title: 'Understanding Hair Fall: Root Causes & Evidence-Based Therapies',
    category: 'Trichology',
    date: 'October 2025',
    readTime: '5 min read',
    author: 'Dr. Manoj Agarwala, MD (CMC Vellore)',
    excerpt:
      'From nutritional deficiencies and hormonal shifts to PRP therapy and hair imaging analysis—how modern trichology diagnoses and treats hair thinning.',
    paragraphs: [
      'Shedding 50 to 100 hairs daily is part of the normal hair cycle, but sudden widening of the part, receding hairlines, or excessive shedding warrants a structured trichology evaluation.',
      'Using digital hair imaging analysis alongside targeted blood work (ferritin, vitamin D, thyroid, and hormonal markers), a dermatologist can differentiate temporary telogen effluvium from pattern hair loss.',
      'Combining root-cause medical correction with evidence-based procedures such as PRP therapy or Regenera Activa yields the most durable density improvements.',
    ],
  },
];
