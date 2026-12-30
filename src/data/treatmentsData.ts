export interface TreatmentDetail {
  slug: string;
  title: string;
  category: string;
  summary: string;
  causes: string[];
  protocol: string[];
  sessions: string;
  aftercare: string;
  faqs: { q: string; a: string }[];
}

export const TREATMENTS_MAP: Record<string, TreatmentDetail> = {
  acne: {
    slug: 'acne',
    title: 'Acne & Acne Scars',
    category: 'General Dermatology',
    summary:
      'Comprehensive medical and procedural management targeting sebum overproduction, follicular inflammation, C. acnes bacteria, and post-acne scarring.',
    causes: [
      'Hormonal fluctuations and androgen sensitivity',
      'Excess sebum production and clogged pilosebaceous follicles',
      'Bacterial colonization and inflammatory response',
      'Comedogenic skincare products or dietary triggers',
    ],
    protocol: [
      'Clinical grading of comedonal, papulopustular, or nodulocystic acne',
      'Targeted topical retinoids, benzoyl peroxide, or oral prescriptions',
      'Salicylic/mandelic medical chemical peels for active breakouts',
      'Fractional CO2 or microneedling RF for depressed acne scars',
    ],
    sessions: '4–6 sessions spaced 3–4 weeks apart for peels or scar resurfacing',
    aftercare: 'Non-comedogenic moisturizer, broad-spectrum SPF 50 sunscreen, and gentle pH-balanced cleanser.',
    faqs: [
      {
        q: 'Can active acne and acne scars be treated together?',
        a: 'Active inflammation is controlled first with medical therapy and gentle peels, followed by scar resurfacing once new breakouts subside.',
      },
      {
        q: 'How soon do medical acne treatments show results?',
        a: 'Most patients notice fewer new breakouts within 4–6 weeks of consistent prescription therapy.',
      },
    ],
  },
  'hair-loss': {
    slug: 'hair-loss',
    title: 'Hair Loss & Alopecia',
    category: 'Trichology & Hair Restoration',
    summary:
      'Diagnostic-first hair restoration combining digital trichoscopy, nutritional/hormonal workup, and evidence-based medical and regenerative therapies.',
    causes: [
      'Androgenetic alopecia (male & female pattern thinning)',
      'Telogen effluvium from stress, illness, or post-partum shifts',
      'Iron, ferritin, vitamin D, B12, or thyroid imbalances',
      'Autoimmune alopecia areata or scalp inflammation',
    ],
    protocol: [
      'Digital trichoscopy & hair density imaging analysis',
      'Targeted blood panel review and medical prescription',
      'Autologous Platelet-Rich Plasma (PRP) or Regenera Activa therapy',
      'Low-Level Laser Therapy (LLLT) and follicular growth boosters',
    ],
    sessions: '4–6 PRP/regenerative sessions spaced 4 weeks apart',
    aftercare: 'Avoid harsh chemical straightening, maintain protein-rich nutrition, and follow prescribed topical serums.',
    faqs: [
      {
        q: 'Is PRP therapy painful?',
        a: 'Topical anesthetic cream is applied beforehand, making the procedure very comfortable with minimal downtime.',
      },
      {
        q: 'When is hair transplantation recommended?',
        a: 'When follicles in a region are permanently miniaturized and medical therapy alone cannot restore density.',
      },
    ],
  },
  'laser-hair-reduction': {
    slug: 'laser-hair-reduction',
    title: 'Laser Hair Reduction',
    category: 'Laser Treatments',
    summary:
      'US-FDA approved triple-wavelength diode laser hair reduction engineered for safe, comfortable, long-term hair reduction on Indian skin tones.',
    causes: [
      'Unwanted facial or body hair growth',
      'PCOS-related hirsutism',
      'Recurrent razor bumps, ingrown hairs, or folliculitis',
    ],
    protocol: [
      'Skin phototype and hair thickness assessment',
      'Cooling-tip diode laser pass targeting melanin in hair follicles',
      'Progressive reduction in hair density, thickness, and regrowth speed',
    ],
    sessions: '6–8 sessions spaced 4–6 weeks apart depending on body area',
    aftercare: 'Avoid waxing or threading between sessions (shaving is permitted) and apply SPF 50 on exposed areas.',
    faqs: [
      {
        q: 'Is laser hair reduction safe for darker Indian skin?',
        a: 'Yes. Our US-FDA approved laser wavelengths and integrated contact cooling protect the epidermis while targeting deep follicles.',
      },
      {
        q: 'Is there any downtime after a session?',
        a: 'None. Mild warmth or redness settles within 1–2 hours, and you can resume normal activities immediately.',
      },
    ],
  },
  melasma: {
    slug: 'melasma',
    title: 'Melasma & Pigmentation',
    category: 'General Dermatology',
    summary:
      'Layered, pigment-safe treatment combining tyrosinase inhibitors, Q-switched laser toning, and strict photoprotection to fade stubborn patches.',
    causes: [
      'Ultraviolet and visible-light exposure',
      'Hormonal changes (pregnancy, oral contraceptives)',
      'Genetic predisposition and heat-induced melanocyte activation',
    ],
    protocol: [
      'Wood’s lamp / dermoscopic depth evaluation (epidermal vs dermal)',
      'Prescription depigmenting creams and antioxidant serums',
      'Gentle glycolic/ferulic peels or Q-switched Nd:YAG laser toning',
    ],
    sessions: '6–8 sessions spaced 2–4 weeks apart with maintenance skincare',
    aftercare: 'Strict daily broad-spectrum tinted sunscreen (iron oxide + SPF 50) reapplied every 3–4 hours.',
    faqs: [
      {
        q: 'Can melasma return after treatment?',
        a: 'Melasma is a chronic pigmentary condition; consistent sun protection and maintenance topicals keep recurrence minimal.',
      },
    ],
  },
  psoriasis: {
    slug: 'psoriasis',
    title: 'Psoriasis',
    category: 'General Dermatology',
    summary:
      'Long-term immune-mediated skin care focusing on rapid plaque clearance, flare prevention, and joint-symptom screening.',
    causes: [
      'Immune-mediated acceleration of skin cell turnover',
      'Genetic predisposition triggered by stress, infections, or cold weather',
    ],
    protocol: [
      'PASI severity scoring and psoriatic arthritis screening',
      'Steroid-sparing topicals, vitamin D analogues, and emollients',
      'Targeted phototherapy or systemic/biologic therapy for moderate-to-severe cases',
    ],
    sessions: 'Ongoing medical follow-up every 4–8 weeks',
    aftercare: 'Daily fragrance-free ceramide moisturization and lukewarm baths.',
    faqs: [
      {
        q: 'Is psoriasis contagious?',
        a: 'No. Psoriasis is an autoimmune skin condition and cannot spread from person to person.',
      },
    ],
  },
  vitiligo: {
    slug: 'vitiligo',
    title: 'Vitiligo & Repigmentation',
    category: 'General Dermatology & Surgery',
    summary:
      'Medical repigmentation, targeted phototherapy, and melanocyte-keratinocyte grafting for stable vitiligo patches.',
    causes: [
      'Autoimmune loss of pigment-producing melanocytes',
      'Genetic susceptibility and oxidative stress',
    ],
    protocol: [
      'Activity assessment to distinguish active vs stable vitiligo',
      'Topical immunomodulators and narrowband UVB phototherapy',
      'Suction blister or non-cultured melanocyte grafting for stable patches',
    ],
    sessions: 'Medical phototherapy 2–3x weekly or single-day surgical grafting for stable lesions',
    aftercare: 'Regular follow-up monitoring and sun protection of depigmented skin.',
    faqs: [
      {
        q: 'When is vitiligo surgery an option?',
        a: 'Surgery is considered when patches have remained completely stable (no new spots or spread) for at least 12 months.',
      },
    ],
  },
  'chemical-peels': {
    slug: 'chemical-peels',
    title: 'Chemical Peels',
    category: 'Aesthetics',
    summary:
      'Dermatologist-formulated superficial and medium-depth peels to refine pores, brighten dull tone, and clear post-acne marks.',
    causes: [
      'Uneven skin tone, sun tan, and dullness',
      'Post-inflammatory hyperpigmentation and mild acne',
    ],
    protocol: [
      'Skin barrier assessment and pre-peel priming',
      'Controlled application of glycolic, salicylic, lactic, or TCA solutions',
      'Neutralization and soothing barrier-repair mask',
    ],
    sessions: '4–6 sessions spaced 2–3 weeks apart',
    aftercare: 'Strict sunscreen use and avoiding exfoliating scrubs for 5 days post-peel.',
    faqs: [
      {
        q: 'Will my skin visibly peel?',
        a: 'Superficial lunch-time peels cause minimal or microscopic flaking, while deeper peels may have 3–5 days of light peeling.',
      },
    ],
  },
  'prp-therapy': {
    slug: 'prp-therapy',
    title: 'PRP Therapy',
    category: 'Trichology & Aesthetics',
    summary:
      'Autologous Platelet-Rich Plasma concentrating your body’s own growth factors to stimulate dormant hair follicles and skin collagen.',
    causes: [
      'Early-to-moderate androgenetic hair thinning',
      'Post-acne texture and dullness (Vampire Facial)',
    ],
    protocol: [
      'Small venous blood draw processed in a sterile dual-spin centrifuge',
      'Topical numbing followed by micro-injections into target scalp or skin zones',
    ],
    sessions: '4–6 monthly sessions followed by quarterly maintenance',
    aftercare: 'Avoid washing hair or applying harsh products for 12–24 hours.',
    faqs: [
      {
        q: 'Is PRP safe?',
        a: 'Yes, because PRP uses your own blood plasma, there is virtually zero risk of allergic reaction.',
      },
    ],
  },
};

export function getTreatmentDetail(slug: string): TreatmentDetail {
  if (TREATMENTS_MAP[slug]) return TREATMENTS_MAP[slug];

  const title = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    slug,
    title,
    category: 'Clinical Dermatology & Cosmetology',
    summary: `Evidence-based diagnosis and individualized care for ${title}, supervised by Dr. Manoj Agarwala (MBBS, MD — CMC Vellore) at M A Skin & Hair Superspeciality Clinic, Raipur.`,
    causes: [
      `Genetic, environmental, or lifestyle triggers contributing to ${title}`,
      'Underlying barrier dysfunction, inflammation, or hormonal factors',
    ],
    protocol: [
      'Detailed clinical & dermoscopic evaluation by Dr. Manoj Agarwala',
      'Customized medical prescriptions from our in-house pharmacy',
      'US-FDA approved procedural or laser therapy when clinically indicated',
    ],
    sessions: 'Personalized treatment timeline determined during initial consultation',
    aftercare: 'Gentle barrier-supportive skincare, broad-spectrum photoprotection, and scheduled follow-ups.',
    faqs: [
      {
        q: `How is ${title} evaluated at M A Skin & Hair Clinic?`,
        a: `Dr. Manoj Agarwala performs a thorough clinical examination to identify the root cause of ${title} before recommending a tailored medical or procedural plan.`,
      },
      {
        q: 'How long before I notice improvement?',
        a: 'Most patients see measurable progress within the first few weeks or sessions depending on severity and adherence to the prescribed protocol.',
      },
    ],
  };
}
