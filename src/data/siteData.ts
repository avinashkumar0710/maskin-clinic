export interface NavLinkItem {
  label: string;
  to: string;
}

export interface NavGroup {
  id: string;
  label: string;
  to?: string;
  icon: string;
  side: 'left' | 'right';
  children?: NavLinkItem[];
}

export const CLINIC_INFO = {
  name: 'M A Skin & Hair Superspeciality Clinic',
  shortName: 'M A Skin & Hair Clinic',
  phoneDisplay: '0771 4003 777',
  phoneHref: 'tel:07714003777',
  mobileDisplay: '+91 7777876292',
  mobileHref: 'tel:+917777876292',
  whatsappHref:
    'https://api.whatsapp.com/send?phone=917777876292&text=Hi,%20I%20am%21%20interested%20in%20M%20A%20Skin%20and%20Hair%20Clinic%20offers',
  appointmentExternalHref: 'https://bit.ly/3o0sHxf',
  email: 'maskinclinic@gmail.com',
  address: 'Geeta Nagar, Choubey Colony, Raipur, Pin: 492001 (C.G.)',
  mapUrl: 'https://goo.gl/maps/MR3e598MiUfUk9vM7',
  workingHours: [
    { days: 'Monday to Saturday', hours: '10:00am to 7:00pm' },
    { days: 'Sunday', hours: '9:30am to 11:30am' },
  ],
  platforms: [
    {
      name: 'Practo',
      href: 'https://www.practo.com/raipur/clinic/m-a-skin-clinic-samta-colony',
      accent: '#199fd9',
    },
    {
      name: 'Justdial',
      href: 'https://www.justdial.com/Raipur-Chhattisgarh/M-A-Skin-Clinic-Raipur-HO/9999PX771-X771-170804182152-M1U3_BZDET',
      accent: '#ff6d00',
    },
    {
      name: 'Google',
      href: 'https://goo.gl/maps/j8vb4ZU5ATSGWkY66',
      accent: '#4285F4',
    },
  ],
};

export const NAV_GROUPS: NavGroup[] = [
  { id: 'home', label: 'HOME', to: '/', icon: 'home', side: 'left' },
  {
    id: 'about',
    label: 'ABOUT US',
    icon: 'about',
    side: 'left',
    children: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Vision & Mission', to: '/vision-mission' },
      { label: 'Why Us', to: '/why-us' },
      { label: 'Team At M A', to: '/our-team' },
      { label: 'Gallery', to: '/gallery' },
    ],
  },
  {
    id: 'skin',
    label: 'SKIN',
    icon: 'skin',
    side: 'left',
    children: [
      { label: 'Psoriasis', to: '/treatment/psoriasis' },
      { label: 'Vitiligo', to: '/treatment/vitiligo' },
      { label: 'Urticaria', to: '/treatment/urticaria' },
      { label: 'Atopic Dermatitis', to: '/treatment/atopic-dermatitis' },
      { label: 'Acne', to: '/treatment/acne' },
      { label: 'Melasma', to: '/treatment/melasma' },
      { label: 'Dermatitis/Eczema', to: '/treatment/dermatitis-eczema' },
      { label: 'Drug Eruptions', to: '/treatment/drug-eruptions' },
      { label: 'Hormonal Skin Disorder', to: '/treatment/hormonal-skin' },
      { label: 'Infections', to: '/treatment/infections' },
      { label: 'Lichen Planus', to: '/treatment/lichen-planus' },
      { label: 'Nail Diseases', to: '/treatment/nail-diseases' },
      { label: 'Pregnancy Related Dermatoses', to: '/treatment/pregnancy-related-dermatoses' },
      { label: 'Rosacea', to: '/treatment/rosacea' },
    ],
  },
  {
    id: 'hair',
    label: 'HAIR',
    icon: 'hair',
    side: 'left',
    children: [
      { label: 'Hair Loss', to: '/treatment/hair-loss' },
      { label: 'Hair Imaging Analysis', to: '/treatment/hair-imaging-analysis' },
      { label: 'PRP Therapy', to: '/treatment/prp-therapy' },
      { label: 'Dermaroller Treatment', to: '/treatment/dermaroller-treatment' },
      { label: 'LLLT Treatment', to: '/treatment/lllt-treatment' },
      { label: 'Regenera Activa Treatment', to: '/treatment/regenera-activa-treatment' },
      { label: 'Hair Transplantation', to: '/treatment/hair-transplantation' },
      { label: 'Alopecia Areata', to: '/treatment/alopecia-areata' },
    ],
  },
  {
    id: 'laser',
    label: 'LASER TREATMENT',
    icon: 'laser',
    side: 'left',
    children: [
      { label: 'Laser Hair Reduction', to: '/treatment/laser-hair-reduction' },
      { label: 'Laser Skin Rejuvenation', to: '/treatment/laser-skin-rejuvenation' },
      { label: 'Skin Resurfacing / Acne Scar Reduction', to: '/treatment/skin-resurfacing-acne-scar-reduction' },
      { label: 'Tattoo Removal', to: '/treatment/tattoo-removal' },
    ],
  },
  {
    id: 'aesthetics',
    label: 'AESTHETICS',
    icon: 'aesthetics',
    side: 'right',
    children: [
      { label: 'Chemical Peels', to: '/treatment/chemical-peels' },
      { label: 'Laser Skin Toning', to: '/treatment/laser-skin-toning' },
      { label: 'Carbon Peel', to: '/treatment/carbon-peel' },
      { label: 'Vampire Facial', to: '/treatment/vampire-facial' },
      { label: 'Botox', to: '/treatment/botox' },
      { label: 'Fillers', to: '/treatment/fillers' },
      { label: 'HIFU Facelift', to: '/treatment/hifu' },
      { label: 'Thread Lift', to: '/treatment/thread-lift' },
    ],
  },
  {
    id: 'surgery',
    label: 'DERMATO SURGERY',
    icon: 'surgery',
    side: 'right',
    children: [
      { label: 'Vitiligo Surgery', to: '/treatment/vitiligo' },
      { label: 'Radiofrequency Ablation', to: '/treatment/radiofrequency-ablation' },
      { label: 'Cryotherapy', to: '/treatment/cryotherapy' },
      { label: 'Skin Tag & Mole Removal', to: '/treatment/skin-tag-mole-removal' },
      { label: 'Wart Removal', to: '/treatment/wart-removal' },
      { label: 'Nail Surgery', to: '/treatment/nail-surgery' },
      { label: 'Intralesional Injection', to: '/treatment/intralesional-injection' },
      { label: 'Ear Lobe Repair Surgery', to: '/treatment/ear-lobe-repair-surgery' },
      { label: 'Ear and Nose Piercing', to: '/treatment/ear-nose-piercing' },
      { label: 'Skin Cancer Excision', to: '/treatment/skin-cancer-excision' },
    ],
  },
  {
    id: 'concerns',
    label: 'CONCERNS',
    icon: 'concerns',
    side: 'right',
    children: [
      { label: 'Acne', to: '/treatment/acne' },
      { label: 'Hair Loss', to: '/treatment/hair-loss' },
      { label: 'Pigmentation', to: '/treatment/pigmentation' },
      { label: 'Skin Care', to: '/treatment/skin-care' },
    ],
  },
  { id: 'blog', label: 'BLOG', to: '/blog', icon: 'blog', side: 'right' },
  { id: 'contact', label: 'CONTACT', to: '/contact-us', icon: 'contact', side: 'right' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    heading: 'ELIMINATE UNWANTED HAIR & DOUBT',
    sub: 'Safe & painless US-FDA approved laser hair removal',
    knowMoreTo: '/treatment/laser-hair-reduction',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 2,
    heading: 'ERASE ACNE & OMIT SCARS',
    sub: 'With our personalized acne erase programme',
    knowMoreTo: '/treatment/skin-resurfacing-acne-scar-reduction',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 3,
    heading: 'FOR THE PERFECT WEDDING LOOK',
    sub: 'Your dermatologist-approved timeline of pre-wedding skin treatments',
    knowMoreTo: '/treatment/skin-care',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 4,
    heading: 'BRING BACK YOUR HAIR & ATTITUDE',
    sub: 'Tailor-made hair-fall therapy & treatments',
    knowMoreTo: '/treatment/hair-loss',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 5,
    heading: 'ENHANCE YOUR SKIN & WEAR IT WITH CONFIDENCE',
    sub: 'Customized prescriptions & services for the everyday glow',
    knowMoreTo: '/treatment/hair-loss',
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1600&q=80',
  },
];

export const DOCTOR_BIO = {
  name: 'Dr. Manoj Agarwala',
  title: 'Medical Director and Principal Dermatologist at M A Skin & Hair Superspeciality Clinic',
  bio: 'Dr. Manoj Agarwala, Medical Director and Principal Dermatologist at M A Skin & Hair Superspeciality Clinic is a well-known name in the field of Dermatology and Cosmetology. An alumnus of the prestigious Christian Medical College, Vellore, Dr. Agarwala believes in a holistic approach to skin diseases and tries to address the root cause of the problem. Dr. Agarwala offers a host of procedures for rejuvenating and enhancing the face and body.',
  image:
    'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
};

export const WELCOME_DATA = {
  heading: 'Welcome to M A Skin & Hair Superspecialty clinic. Dermatologist and cosmetologist center',
  body: 'M A Skin & Hair Superspecialty clinic is a one-stop-shop for all your hair and skin problem. We believe in giving fast and effective hair loss solutions in Raipur using the latest technology. Sourced from around the world and superior medical expertise to give you the best in class. Our 360 degree approaches to hair and skin treatment ensure our hair fall and scalp care treatments are completely safe and highly effective.',
};

export const CREDENTIAL_CARDS = [
  {
    id: 'qualification',
    title: 'Qualification',
    highlighted: false,
    items: ['MBBS, MD (CMC, Vellore)', 'Fellowship in Lasers & Aesthetics'],
  },
  {
    id: 'awards',
    title: 'Awards',
    highlighted: true,
    items: [
      'Young Investigator Award 2013. Utah, USA',
      'Winner of "Make Your Mark in Science 2011" - Wiley Online International',
      'Gold medals in MBBS',
      'Best Outgoing University Medical graduate 2007 Four University',
    ],
  },
  {
    id: 'honours',
    title: 'Honours',
    highlighted: false,
    items: [
      'Strauss and Katz World Congress Fund Scholarship - AAD 2016',
      'IADVL Fellow for Lasers Aesthetics- 2015',
    ],
  },
];

export const SERVICES_LIST = [
  { title: 'General Dermatology', to: '/treatment/acne', icon: 'skin' },
  { title: 'Aesthetics', to: '/treatment/chemical-peels', icon: 'aesthetics' },
  { title: 'Laser Treatments', to: '/treatment/laser-hair-reduction', icon: 'laser' },
  { title: 'Dermatological Surgery', to: '/treatment/radiofrequency-ablation', icon: 'surgery' },
];

export const SERVICES_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    caption: 'Advanced Dermatology Consultation Room',
  },
  {
    src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    caption: 'US-FDA Approved Laser Equipment',
  },
  {
    src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    caption: 'Sterile Dermato-Surgery Suite',
  },
  {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    caption: 'Holistic Hair & Scalp Diagnostics',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Dr. Manoj Agarwala',
    role: 'Medical Director & Principal Dermatologist',
    credentials: 'MBBS, MD (CMC, Vellore) · Fellowship in Lasers & Aesthetics',
    bio: 'Alumnus of Christian Medical College, Vellore, specializing in clinical dermatology, lasers, hair restoration, and dermato-surgery.',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Clinical Aesthetics & Laser Team',
    role: 'Certified Laser & Medi-Facial Specialists',
    credentials: 'US-FDA Laser Safety & Post-Procedure Care',
    bio: 'Trained clinical technicians assisting with laser hair reduction, Q-switched toning, chemical peels, and sterile dermato-surgical preparation.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'In-House Pharmacy & Patient Care',
    role: 'Dermatological Dispensing & Counselling',
    credentials: 'Verified Dermatological Formulations',
    bio: 'Dedicated pharmacy and patient coordination team ensuring accurate prescription dispensing, patch-test guidance, and follow-up scheduling.',
    image:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80',
  },
];

export const BEFORE_AFTER_ROWS = [
  {
    id: 'skin',
    title: 'Skin Treatment',
    imageLeft: true,
    description:
      "The change in skin's appearance may give rise to emotional burden & depression that leads to anger, fear, shame, anxiety, embarrassment, and so on. This drives to a reduction in self-confidence which spirals down to many other disorders. We, at M A Skin & Hair Clinic, know what it feels like to be living with textured and bumpy skin, which is why we offer not just a treatment but a proper solution to the problem. The patient can see the difference after a few sessions itself according to their skin problems. At M A Skin & Hair Clinic, we provide proper care to incorporate the latest technology in making your skin radiant & youthful again.",
    beforeImage:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&w=900&q=80',
    beforeFilter: 'contrast(1.06)',
    afterFilter: 'none',
  },
  {
    id: 'hair',
    title: 'Hair Treatment',
    imageLeft: false,
    description:
      'Millions of people across the world feel upset over hair problems, as luscious hairs make a person look attractive and elegant. A hair specialist can ascertain the exact reason for hair problems & hair fall like hormonal changes, tension, anxiety, depression, etc., We at M A Skin & Hair Clinic brings you a reason to smile as you would be in safe hands with Dr. Manoj Agarwala since he has the experience, qualification, and accredited team to manage your any difficulty regarding hair.',
    beforeImage:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    beforeFilter: 'contrast(1.05)',
    afterFilter: 'none',
  },
  {
    id: 'laser',
    title: 'Laser Treatment',
    imageLeft: true,
    description:
      'We at M A Skin & Hair Superspecialty clinic, Treatment provides the best laser treatment in Chhattisgarh like Laser Hair Reduction, Laser Skin Rejuvenation, Tattoo Removal, Acne Scar Reduction and so on. Laser Treatment uses laser light to remove diseased tissues or heal bleeding blood vessels. Laser surgery may also be done to rebuild the skin and reduce wrinkles, sunspots, tattoos, or birthmarks. The treatment helps skin appear firm and supple giving a youthful look. It infuses skin with restorative nutrients that vastly improve skin texture.',
    beforeImage:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80',
    beforeFilter: 'contrast(1.05)',
    afterFilter: 'none',
  },
];

export const WHY_US_ITEMS = [
  'Evaluation by medical professionals',
  'Good ambience',
  'In-house Pharmacy',
  'Advanced equipment',
  'Centrally located',
  'Perfect blend of quality and economy',
  'Individualized treatment',
  'Experienced professional team',
  'Treatment by time tested protocols recommended by professional bodies',
];

export const MEDIA_MENTIONS = [
  { name: 'Raipur Lifestyle Magazine', subtitle: 'FEATURED CLINIC' },
  { name: 'Health Mantra', subtitle: 'DERMATOLOGY EXPERT' },
  { name: 'Hitavada', subtitle: 'MEDICAL COLUMN' },
  { name: 'Central Chronicle', subtitle: 'SKIN & HAIR CARE' },
  { name: 'News 18', subtitle: 'HEALTH SPECIAL' },
  { name: 'The Pioneer', subtitle: 'CLINICAL EXCELLENCE' },
];
