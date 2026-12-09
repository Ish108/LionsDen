export interface BranchPricingTier {
  package: string;
  durationMonths: number;
  male: number;
  female: number;
  couple: number;
  kids: number;
}

export interface BranchInfo {
  id: string;
  name: string;
  city: string;
  shortLabel: string;
  address: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  coordinates: string;
  lat: number;
  lng: number;
  googleMapsUrl: string;
  landmark: string;
  localSeoSummary: string;
  isHQ?: boolean;
  pricing: BranchPricingTier[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "FACILITY" | "STRIKING" | "GRAPPLING & KIDS";
  disciplineId: string;
}

export interface DisciplineInfo {
  id: string;
  index: string;
  name: string;
  shortName: string;
  dialAngleDeg: number;
  summary: string;
  metrics: { label: string; value: number }[];
  beginnerFocus: string[];
  advancedFocus: string[];
  kidsFocus?: string[];
  image: string;
  isPrimaryDial: boolean;
}

export interface CoachInfo {
  id: string;
  name: string;
  moniker: string;
  role: string;
  badge: string;
  record?: string;
  experience: string;
  motto?: string;
  bio: string;
  specialties: string[];
  instagram?: string;
  image: string;
}

export interface TimetableSlot {
  id: string;
  dayRange: string;
  timeSlot: string;
  session: string;
  disciplineId: string;
  category: "MORNING" | "KIDS" | "EVENING";
  coach: string;
  coachAlias: string;
  status: "OPEN" | "FILLING FAST" | "FIGHT TEAM";
}

export interface ReviewItem {
  id: string;
  author: string;
  program: string;
  meta: string;
  quote: string;
  rating: number;
}

export const BRAND_INFO = {
  name: "LION'S DEN FIGHT CLUB",
  legalName: "LION'S DEN MIXED MARTIAL ARTS ACADEMY",
  entity: "Lion's Den Fight Club Pvt. Ltd.",
  tagline: "#1 Mixed Martial Arts School in India",
  heroSubline: "DISCOVER YOUR BEST VERSION INSIDE YOU",
  philosophy:
    "We teach martial arts because we love it — not because we want to make money off you. Every coach is an active professional fighter delivering individual attention in every session.",
  established: "EST. 2019",
  hqCoordinates: "28°33'N, 77°14'E",
  hqAddress: "E-32A Basement, Amar Colony, Lajpat Nagar, New Delhi, Delhi 110024",
  hours: "MON – SAT // 06:00 AM – 09:00 PM",
  phonePrimary: "+91 98997 62760",
  phoneSecondary: "+91 70786 07663",
  whatsappUrl: "https://wa.me/919899762760",
  email: "Officiallionsdenfightclub@gmail.com",
  googleRating: "4.8",
  googleReviewCount: "234+",
  socials: {
    instagram: "https://www.instagram.com/lionsdenfightclub/",
    youtube: "https://www.youtube.com/@lionsdenfightclub",
    facebook: "https://www.facebook.com/lionsdenfightclub",
    x: "https://x.com/LionsDenFightC1",
    linkedin: "https://www.linkedin.com/company/lion-s-den-fight-club/",
  },
  tickerItems: [
    "MMA",
    "MUAY THAI",
    "WRESTLING",
    "JIU-JITSU",
    "BOXING",
    "KICKBOXING",
    "SELF DEFENCE",
    "12-WEEK TRANSFORMATION",
  ],
};

export const STANDARD_BATCH_TIMINGS = {
  morningAdults: ["06:00 AM - 07:00 AM", "07:00 AM - 08:00 AM", "08:00 AM - 09:00 AM"],
  kids: ["04:00 PM - 05:00 PM", "05:00 PM - 06:00 PM"],
  eveningAdults: ["06:00 PM - 07:00 PM", "07:00 PM - 08:00 PM", "08:00 PM - 09:00 PM"],
};

export const ALL_TRIAL_SLOTS = [
  "06:00 AM - 07:00 AM (Morning Adults)",
  "07:00 AM - 08:00 AM (Morning Adults)",
  "08:00 AM - 09:00 AM (Morning Adults)",
  "04:00 PM - 05:00 PM (Kids Batch 6-12)",
  "05:00 PM - 06:00 PM (Kids Batch 6-12)",
  "06:00 PM - 07:00 PM (Evening Adults)",
  "07:00 PM - 08:00 PM (Evening Adults)",
  "08:00 PM - 09:00 PM (Evening Adults)",
];

const DELHI_NCR_STANDARD_PRICING: BranchPricingTier[] = [
  { package: "Monthly", durationMonths: 1, male: 5000, female: 5000, couple: 9000, kids: 4000 },
  { package: "3 Months", durationMonths: 3, male: 12000, female: 12000, couple: 21600, kids: 9600 },
  { package: "6 Months", durationMonths: 6, male: 21000, female: 21000, couple: 42000, kids: 16800 },
  { package: "1 Year", durationMonths: 12, male: 30000, female: 30000, couple: 55000, kids: 24000 },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: "amar-colony",
    name: "AMAR COLONY",
    city: "NEW DELHI (HQ)",
    shortLabel: "AMAR COLONY",
    address: "E-32A Basement, Amar Colony, Lajpat Nagar, New Delhi 110024",
    addressLocality: "Amar Colony, Lajpat Nagar, New Delhi",
    addressRegion: "DL",
    postalCode: "110024",
    coordinates: "28.5594° N, 77.2409° E",
    lat: 28.5594,
    lng: 77.2409,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lion%27s+Den+Fight+Club+E-32A+Amar+Colony+Lajpat+Nagar+New+Delhi+110024",
    landmark: "Near Amar Colony Market & Moolchand / Lajpat Nagar Metro",
    localSeoSummary:
      "Lion's Den Fight Club Amar Colony (E-32A Basement, Lajpat Nagar IV, New Delhi 110024) is the founding headquarters academy established in 2019 by MFN 1 and Phuket Muay Thai veteran Vijay Saini. Rated 4.8 out of 5 across 234+ Google reviews, the Amar Colony gym trains beginners, women, kids (ages 6–12), and active pro MMA fighters in Mixed Martial Arts, Muay Thai, Boxing, Wrestling, Brazilian Jiu-Jitsu, and 12-Week Body Transformation. Morning batches run 06:00 AM–09:00 AM, kids batches run 04:00 PM–06:00 PM, and evening adult sessions run 06:00 PM–09:00 PM Monday through Saturday. Monthly memberships start at ₹5,000 for adults (₹4,000 for kids), with 3-month, 6-month (₹21,000), and annual plans (₹30,000), and every new visitor receives a free 1-day trial session with loaner gloves provided.",
    isHQ: true,
    pricing: DELHI_NCR_STANDARD_PRICING,
  },
  {
    id: "chhatarpur",
    name: "CHHATARPUR",
    city: "SOUTH DELHI",
    shortLabel: "CHHATARPUR",
    address: "Kh 619/7 min, opp. Tivoli Garden, Block A1, Chhatarpur, New Delhi 110074",
    addressLocality: "Chhatarpur, South Delhi",
    addressRegion: "DL",
    postalCode: "110074",
    coordinates: "28.4962° N, 77.1847° E",
    lat: 28.4962,
    lng: 77.1847,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lion%27s+Den+Fight+Club+Chhatarpur+Tivoli+Garden+New+Delhi+110074",
    landmark: "Opposite Tivoli Garden Resort, Chhatarpur Road",
    localSeoSummary:
      "Lion's Den Fight Club Chhatarpur (Kh 619/7 min, opposite Tivoli Garden, Block A1, New Delhi 110074) brings pro-fighter-led MMA, Muay Thai, Wrestling, Boxing, and BJJ coaching to South Delhi and Mehrauli. Every session is guided personally by active competitive fighters following Founder Vijay Saini's curriculum, making the mat welcoming for first-time fitness beginners, self-defense learners, and aspiring cage athletes alike. Open Monday to Saturday with dedicated morning batches (06:00 AM–09:00 AM), Kids Self-Defense (04:00 PM–06:00 PM), and evening adult combat classes (06:00 PM–09:00 PM). Transparent plans start at ₹5,000/month (₹4,000/month for kids), ₹12,000 for 3 months, ₹21,000 for 6 months, and ₹30,000 annually, beginning with an obligation-free 1-day trial.",
    pricing: DELHI_NCR_STANDARD_PRICING,
  },
  {
    id: "ghaziabad",
    name: "GHAZIABAD",
    city: "UTTAR PRADESH",
    shortLabel: "GHAZIABAD",
    address: "C-39 RDC, Lion's Den, Raj Nagar, Ghaziabad, Uttar Pradesh 201002",
    addressLocality: "RDC Raj Nagar, Ghaziabad",
    addressRegion: "UP",
    postalCode: "201002",
    coordinates: "28.6757° N, 77.4433° E",
    lat: 28.6757,
    lng: 77.4433,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lion%27s+Den+Fight+Club+C-39+RDC+Raj+Nagar+Ghaziabad+201002",
    landmark: "Central RDC Market District, Raj Nagar",
    localSeoSummary:
      "Lion's Den Fight Club Ghaziabad (C-39 RDC, Raj Nagar, Ghaziabad, UP 201002) is the premier combat sports and fitness academy in Indirapuram-Ghaziabad-Raj Nagar corridor. Offering structured coaching across 10 programs including Mixed Martial Arts, Muay Thai, Kickboxing, Wrestling, Brazilian Jiu-Jitsu, Boxing, Kids Martial Arts, and 12-Week Transformation, all instruction comes directly from experienced fighters rather than generic commercial gym trainers. Training runs Monday through Saturday across morning (06:00 AM–09:00 AM), kids 6–12 (04:00 PM–06:00 PM), and evening adult (06:00 PM–09:00 PM) slots. Membership starts at ₹5,000 monthly (₹4,000 for kids), ₹12,000 quarterly, ₹21,000 for 6 months, and ₹30,000 yearly with complimentary loaner gear on your free 1-day trial.",
    pricing: DELHI_NCR_STANDARD_PRICING,
  },
  {
    id: "mayur-vihar",
    name: "MAYUR VIHAR",
    city: "EAST DELHI",
    shortLabel: "MAYUR VIHAR",
    address: "Mayur Vihar Combat Center, East Delhi (Contact +91 98997 62760 for gate access)",
    addressLocality: "Mayur Vihar, East Delhi",
    addressRegion: "DL",
    postalCode: "110091",
    coordinates: "28.6078° N, 77.2941° E",
    lat: 28.6078,
    lng: 77.2941,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lion%27s+Den+Fight+Club+Mayur+Vihar+East+Delhi",
    landmark: "Mayur Vihar Phase I & Noida Link Corridor",
    localSeoSummary:
      "Lion's Den Fight Club Mayur Vihar serves East Delhi and Noida border residents with championship-pedigree MMA, Muay Thai, Boxing, Wrestling, and self-defense training. Built on direct coach mentorship and small-group technical attention, beginners build cardio, posture, and real striking/grappling defense safely from day one without intimidation. Open Monday to Saturday during morning adult (06:00 AM–09:00 AM), kids 6–12 (04:00 PM–06:00 PM), and evening adult (06:00 PM–09:00 PM) batches. Fees start at ₹5,000/month (₹4,000/month kids), ₹12,000 for 3 months, ₹21,000 for 6 months, and ₹30,000/year, with discounted couple packages from ₹9,000/month. Call +91 98997 62760 for exact gate directions and instant trial slot confirmation.",
    pricing: [
      { package: "Monthly", durationMonths: 1, male: 5000, female: 5000, couple: 9000, kids: 4000 },
      { package: "3 Months", durationMonths: 3, male: 12000, female: 12000, couple: 21000, kids: 9600 },
      { package: "6 Months", durationMonths: 6, male: 21000, female: 21000, couple: 40000, kids: 16800 },
      { package: "1 Year", durationMonths: 12, male: 30000, female: 30000, couple: 55000, kids: 24000 },
    ],
  },
  {
    id: "faridabad",
    name: "FARIDABAD",
    city: "HARYANA",
    shortLabel: "FARIDABAD",
    address: "JMD Market, Sector 42 Area, Faridabad, Haryana",
    addressLocality: "Sector 42, Faridabad",
    addressRegion: "HR",
    postalCode: "121010",
    coordinates: "28.4610° N, 77.3007° E",
    lat: 28.461,
    lng: 77.3007,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lion%27s+Den+Fight+Club+JMD+Market+Sector+42+Faridabad+Haryana",
    landmark: "JMD Market / Surajkund Badarpur Road Corridor",
    localSeoSummary:
      "Lion's Den Fight Club Faridabad (JMD Market, Sector 42 Area, Faridabad, Haryana) delivers full-spectrum MMA, Muay Thai, Boxing, Wrestling, Brazilian Jiu-Jitsu, and Women's Self-Defense coaching along the Surajkund–South Delhi corridor. Athletes train under active Lion's Den fighter-coaches across beginner fitness tracks and competition prep Monday to Saturday from 06:00 AM–09:00 AM (adults morning), 04:00 PM–06:00 PM (kids ages 6–12), and 06:00 PM–09:00 PM (adults evening). Faridabad features accessible local fee tiers starting at ₹4,000/month male and ₹3,500/month for women & kids (couples ₹6,500/month), ₹8,400–₹9,600 quarterly, ₹14,700–₹16,800 for 6 months, and ₹21,000–₹24,000 annually, including a 100% free 1-day trial session.",
    pricing: [
      { package: "Monthly", durationMonths: 1, male: 4000, female: 3500, couple: 6500, kids: 3500 },
      { package: "3 Months", durationMonths: 3, male: 9600, female: 8400, couple: 15600, kids: 8400 },
      { package: "6 Months", durationMonths: 6, male: 16800, female: 14700, couple: 27700, kids: 14700 },
      { package: "1 Year", durationMonths: 12, male: 24000, female: 21000, couple: 39000, kids: 21000 },
    ],
  },
  {
    id: "bangalore",
    name: "BENGALURU",
    city: "KARNATAKA",
    shortLabel: "BENGALURU",
    address: "118, 2nd Cross, 3rd Main Road, Mico Layout, BTM Layout 2nd Stage, Bengaluru 560076",
    addressLocality: "BTM Layout 2nd Stage, Bengaluru",
    addressRegion: "KA",
    postalCode: "560076",
    coordinates: "12.9166° N, 77.6101° E",
    lat: 12.9166,
    lng: 77.6101,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lion%27s+Den+Fight+Club+118+2nd+Cross+Mico+Layout+BTM+Layout+Bengaluru+560076",
    landmark: "Mico Layout, BTM Layout 2nd Stage near Silk Board / Koramangala",
    localSeoSummary:
      "Lion's Den Fight Club Bengaluru (118, 2nd Cross, 3rd Main Road, Mico Layout, BTM Layout 2nd Stage, Bengaluru 560076) brings India's #1 mixed martial arts curriculum from Delhi NCR straight to South Bengaluru's tech & residential hub. Rated among top combat gyms near Koramangala, HSR, and Jayanagar, our BTM academy runs morning batches (06:00 AM–09:00 AM), kids 6–12 classes (04:00 PM–06:00 PM), and evening adult sessions (06:00 PM–09:00 PM) Monday through Saturday. Master MMA, Muay Thai, Boxing, Wrestling, Jiu-Jitsu, Self-Defense, and 12-Week Transformation with active pro fighter coaching. Plans begin at ₹5,000 monthly (₹4,000 kids), ₹12,000 for 3 months, ₹22,000 for 6 months, and ₹36,000 annually — start with a free 1-day trial pass.",
    pricing: [
      { package: "Monthly", durationMonths: 1, male: 5000, female: 5000, couple: 9000, kids: 4000 },
      { package: "3 Months", durationMonths: 3, male: 12000, female: 12000, couple: 22000, kids: 10000 },
      { package: "6 Months", durationMonths: 6, male: 22000, female: 22000, couple: 40000, kids: 18000 },
      { package: "1 Year", durationMonths: 12, male: 36000, female: 36000, couple: 60000, kids: 28000 },
    ],
  },
];

export const DISCIPLINES: DisciplineInfo[] = [
  {
    id: "mma",
    index: "01",
    name: "MIXED MARTIAL ARTS",
    shortName: "MMA",
    dialAngleDeg: -50,
    summary:
      "Full-contact synthesis of Boxing, Muay Thai, Brazilian Jiu-Jitsu, and Wrestling. Structured pathways from day-one fundamentals to Battle Time cage competition.",
    metrics: [
      { label: "STRIKING", value: 94 },
      { label: "GRAPPLING", value: 96 },
      { label: "FIGHT IQ", value: 98 },
    ],
    beginnerFocus: [
      "Fundamental stances, punches, takedowns & submissions",
      "Safe technique drilling & fight-tank conditioning",
    ],
    advancedFocus: [
      "Cage wall-wrestling & striking-to-takedown transitions",
      "Controlled live sparring & national/pro fight camp prep",
    ],
    kidsFocus: ["Ages 6–12 discipline, confidence & age-safe drills"],
    image: "/images/programs/mma.jpg",
    isPrimaryDial: true,
  },
  {
    id: "muay-thai",
    index: "02",
    name: "MUAY THAI",
    shortName: "MUAY THAI",
    dialAngleDeg: 42,
    summary:
      "The Art of Eight Limbs rooted in Founder Vijay Saini's Sawit Muay Thai Camp lineage from Phuket, Thailand. Punches, kicks, elbows, knees, and devastating clinch control.",
    metrics: [
      { label: "STRIKING", value: 98 },
      { label: "CLINCH", value: 92 },
      { label: "CARDIO", value: 95 },
    ],
    beginnerFocus: [
      "Eight-limb mechanics: jab-cross, teeps, roundhouse kicks, knees & elbows",
      "Thai pad work, footwork & defensive checks",
    ],
    advancedFocus: [
      "Close-quarters plum clinch sweeps & knee strikes",
      "Technical ring sparring & fight strategy",
    ],
    image: "/images/programs/muay-thai.jpg",
    isPrimaryDial: true,
  },
  {
    id: "wrestling",
    index: "03",
    name: "WRESTLING",
    shortName: "WRESTLING",
    dialAngleDeg: 132,
    summary:
      "The structural backbone of dominant MMA. Explosive level changes, takedown chains, top-control pressure, and relentless scrambling.",
    metrics: [
      { label: "TAKEDOWNS", value: 97 },
      { label: "TOP CONTROL", value: 95 },
      { label: "EXPLOSIVENESS", value: 94 },
    ],
    beginnerFocus: [
      "Stances, hand-fighting grips, single/double-leg entries",
      "Sprawls, mat returns & core conditioning",
    ],
    advancedFocus: [
      "Chain wrestling, fence-control & scramble transitions",
      "Live wrestling rounds & match preparation",
    ],
    kidsFocus: ["Ages 6–12 agility, balance & safe tumbling"],
    image: "/images/programs/wrestling.jpg",
    isPrimaryDial: true,
  },
  {
    id: "jiu-jitsu",
    index: "04",
    name: "BRAZILIAN JIU-JITSU",
    shortName: "JIU-JITSU",
    dialAngleDeg: -135,
    summary:
      "High-IQ ground combat built on leverage over brute size. Master positional dominance, escapes, sweeps, joint locks, and chokes.",
    metrics: [
      { label: "SUBMISSIONS", value: 96 },
      { label: "LEVERAGE", value: 98 },
      { label: "DEFENSE", value: 92 },
    ],
    beginnerFocus: [
      "Guard retention, mount escapes & positional hierarchy",
      "Foundational armbars, triangles & rear-naked chokes",
    ],
    advancedFocus: [
      "No-Gi & Gi transition chains & submission traps",
      "Live positional rolling & tournament readiness",
    ],
    kidsFocus: ["Bully-proof leverage & focus for ages 6–12"],
    image: "/images/programs/jiu-jitsu.jpg",
    isPrimaryDial: true,
  },
  {
    id: "boxing",
    index: "05",
    name: "BOXING",
    shortName: "BOXING",
    dialAngleDeg: 0,
    summary:
      "Pure sweet science: crisp footwork, head movement, counterpunching, and heavy-bag power coached by active combat specialists.",
    metrics: [
      { label: "HAND SPEED", value: 97 },
      { label: "FOOTWORK", value: 94 },
      { label: "POWER", value: 93 },
    ],
    beginnerFocus: [
      "Stance, jab/cross/hook/uppercut mechanics & guard discipline",
      "Shadowboxing, mitt work & stamina conditioning",
    ],
    advancedFocus: [
      "Slip-and-counter combinations & ring generalship",
      "Controlled technical sparring & amateur bout prep",
    ],
    image: "/images/programs/boxing.jpg",
    isPrimaryDial: false,
  },
  {
    id: "kickboxing",
    index: "06",
    name: "KICKBOXING",
    shortName: "KICKBOXING",
    dialAngleDeg: 0,
    summary:
      "High-velocity hand-and-foot striking blending crisp boxing combinations with devastating low, body, and head kicks.",
    metrics: [
      { label: "STRIKING", value: 95 },
      { label: "AGILITY", value: 93 },
      { label: "CONDITIONING", value: 94 },
    ],
    beginnerFocus: [
      "Punch-kick rhythm, balance & defensive shelling",
      "Heavy bag & focus-pad combinations",
    ],
    advancedFocus: [
      "Dutch-style pressure combos, angles & feints",
      "Controlled sparring & competition strategy",
    ],
    image: "/images/programs/kickboxing.jpg",
    isPrimaryDial: false,
  },
  {
    id: "fitness-kickboxing",
    index: "07",
    name: "FITNESS & KICKBOXING",
    shortName: "FIT + KICKBOXING",
    dialAngleDeg: 0,
    summary:
      "High-intensity combat conditioning designed to torch calories, relieve stress, and teach authentic striking fundamentals in one explosive hour.",
    metrics: [
      { label: "FAT BURN", value: 98 },
      { label: "STAMINA", value: 95 },
      { label: "STRESS RELIEF", value: 96 },
    ],
    beginnerFocus: [
      "Zero-prior-experience pad & bag rounds",
      "Full-body core & metabolic conditioning",
    ],
    advancedFocus: [
      "High-output combination intervals & partner drills",
      "Functional strength & real self-defense mechanics",
    ],
    image: "/images/programs/fitness-kickboxing.jpg",
    isPrimaryDial: false,
  },
  {
    id: "self-defence",
    index: "08",
    name: "SELF DEFENCE & WOMEN'S BATCH",
    shortName: "SELF DEFENCE",
    dialAngleDeg: 0,
    summary:
      "Practical street-ready situational awareness, threat de-escalation, and rapid escape mechanics — featuring dedicated Women's Self-Defense modules.",
    metrics: [
      { label: "AWARENESS", value: 98 },
      { label: "ESCAPES", value: 96 },
      { label: "CONFIDENCE", value: 99 },
    ],
    beginnerFocus: [
      "Wrist/grab breaks, distance management & verbal boundaries",
      "High-percentage strikes to vulnerable targets",
    ],
    advancedFocus: [
      "Scenario-based multi-angle pressure drills",
      "Women's Empowerment workshops led in safe environments",
    ],
    image: "/images/programs/self-defence.jpg",
    isPrimaryDial: false,
  },
  {
    id: "kids-self-defense",
    index: "09",
    name: "KIDS SELF-DEFENSE (AGES 6–12)",
    shortName: "KIDS ACADEMY",
    dialAngleDeg: 0,
    summary:
      "Led by Certified Kids Trainer Vineet Saini. Builds bully-proof confidence, focus, coordination, and respect through structured combat games and drills.",
    metrics: [
      { label: "DISCIPLINE", value: 98 },
      { label: "COORDINATION", value: 95 },
      { label: "SAFETY", value: 99 },
    ],
    beginnerFocus: [
      "Awareness, de-escalation & escapes from grabs/holds",
      "Motor skills, balance & respectful mat etiquette",
    ],
    advancedFocus: [
      "Age-appropriate sparring & situational awareness",
      "Dedicated 4:00 PM & 5:00 PM daily batches",
    ],
    image: "/images/programs/kids-self-defense.jpg",
    isPrimaryDial: false,
  },
  {
    id: "fitness",
    index: "10",
    name: "FITNESS & 12-WEEK TRANSFORMATION",
    shortName: "FITNESS",
    dialAngleDeg: 0,
    summary:
      "Strength & Conditioning, HIIT, Functional Training, Yoga & Mobility, 1-on-1 Personal Coaching, and our flagship 12 Weeks Transformation Program.",
    metrics: [
      { label: "STRENGTH", value: 94 },
      { label: "MOBILITY", value: 91 },
      { label: "ENDURANCE", value: 96 },
    ],
    beginnerFocus: [
      "Structured fat loss, core strength & joint mobility",
      "HIIT circuits & nutritional accountability",
    ],
    advancedFocus: [
      "12 Weeks Transformation Program & 1-on-1 personal coaching",
      "Athletic power & combat-grade conditioning",
    ],
    image: "/images/programs/transformation.jpg",
    isPrimaryDial: false,
  },
];

export const COACHES: CoachInfo[] = [
  {
    id: "vijay-saini",
    name: "VIJAY SAINI",
    moniker: "A LION",
    role: "FOUNDER & HEAD MENTOR",
    badge: "FOUNDER // MFN 1 VETERAN",
    experience: "21+ YEARS",
    record: "AIMMAA 2017 BEST COACH",
    motto: "Growing MMA in India from the mat up — physical power meets mental mastery.",
    bio: "Trained in Freestyle Muay Thai at Sawit Muay Thai Camp in Phuket, Thailand, earning the moniker 'Lion' for his undefeated streak at Thailand's Lions Club. Black Belt in Taekwondo, Matrix Fight Night (MFN 1) veteran, skilled in Kickboxing, Boxing, Wrestling, JKD, and BJJ.",
    specialties: ["Freestyle Muay Thai", "Pro MMA", "Taekwondo Black Belt", "BJJ & JKD"],
    instagram: "https://www.instagram.com/vijaylion00",
    image: "/images/coaches/vijay-saini.jpg",
  },
  {
    id: "aakash-saini",
    name: "AAKASH SAINI",
    moniker: "SHADOW",
    role: "DIRECTOR & HEAD COACH",
    badge: "DIRECTOR // PRO FIGHTER",
    experience: "PRO MMA & BOXING",
    record: "DEVILS OCTAGON / RED LEAGUE",
    motto: "Train with purpose. Fight with heart. Win with respect.",
    bio: "The driving operational force behind Lion's Den Fight Club. A professional MMA fighter and boxing specialist respected for hands-on coaching, intense fight camps, and guiding beginners and pros alike to think, move, and live like champions.",
    specialties: ["Boxing Specialist", "Fight Camp Strategy", "Pro MMA"],
    instagram: "https://www.instagram.com/shadow_aakash_saini/",
    image: "/images/coaches/aakash-saini.jpg",
  },
  {
    id: "waris-khan",
    name: "WARIS KHAN",
    moniker: "THE MIGHTY STRIKER",
    role: "HEAD MMA COACH",
    badge: "HEAD COACH // 9-3-0",
    experience: "SINCE 2014",
    record: "9-3-0 MMA RECORD",
    motto: "Precision striking built on a decade of martial discipline.",
    bio: "Started martial arts in 2014. Taekwondo Black Belt and Wushu State Championship competitor now serving as Head MMA Coach with an active 9-3-0 fighting record.",
    specialties: ["MMA Striking", "Taekwondo Black Belt", "Wushu"],
    instagram: "https://www.instagram.com/the_mighty_striker",
    image: "/images/coaches/waris-khan.jpg",
  },
  {
    id: "harsh",
    name: "HARSH",
    moniker: "THE GOLDEN KNIGHT",
    role: "HEAD COACH",
    badge: "HEAD COACH // ACTIVE PRO",
    experience: "SINCE 2019",
    record: "FULL-TIME ACTIVE FIGHTER",
    motto: "Started for fitness in 2019 — forged into a full-time active cage fighter.",
    bio: "27-year-old full-time active MMA fighter whose journey embodies Lion's Den's promise: walked in for fitness in 2019, evolved into a ferocious kickboxing-first competitor and head coach.",
    specialties: ["Kickboxing", "MMA Striking", "Ring Conditioning"],
    instagram: "https://www.instagram.com/the_golden_knight08",
    image: "/images/coaches/harsh.jpg",
  },
  {
    id: "ankit-chauhan",
    name: "ANKIT CHAUHAN",
    moniker: "ANKIT THE KONG",
    role: "SENIOR COACH",
    badge: "SENIOR COACH // MMA CHAMPION",
    experience: "SINCE 2021",
    record: "MMA CHAMPION TITLE",
    motto: "Relentless forward pressure — inside the cage and on the coaching mat.",
    bio: "Entered Mixed Martial Arts in 2021 and surged through the competitive ranks with lightning speed to claim an MMA Championship title, now mentoring the next wave of fighters.",
    specialties: ["Heavy Striking", "Cage Pressure", "Competition Prep"],
    instagram: "https://www.instagram.com/the_kong_of_ghaziabad",
    image: "/images/coaches/ankit-chauhan.jpg",
  },
  {
    id: "vikas-saini",
    name: "VIKAS SAINI",
    moniker: "LION HEART",
    role: "SENIOR COACH",
    badge: "SENIOR COACH // RISING STAR",
    experience: "ACTIVE FIGHTER",
    record: "STRIKING & MMA",
    motto: "Fight with courage. Train with pride. Never back down.",
    bio: "Explosive MMA and striking coach celebrated for sharp technical precision, combat strategy, and pushing students beyond their self-imposed limits.",
    specialties: ["Explosive Striking", "Combat Strategy", "Pad Work"],
    image: "/images/coaches/vikas-saini.jpg",
  },
  {
    id: "shivam-prajapati",
    name: "SHIVAM PRAJAPATI",
    moniker: "WARHORSE",
    role: "MMA COACH & ATHLETE",
    badge: "COACH // 10+ CAGE FIGHTS",
    experience: "~5 YEARS MMA",
    record: "10+ CAGE BOUTS",
    motto: "Strength foundation meets high-pressure fight IQ.",
    bio: "Experienced MMA athlete with nearly 5 years of training and 10+ cage competitions. Combines a deep strength-training background with well-rounded striking, wrestling, and grappling.",
    specialties: ["Strength & Conditioning", "Wrestling", "MMA Grappling"],
    image: "/images/coaches/shivam-prajapati.jpg",
  },
  {
    id: "vineet-saini",
    name: "VINEET SAINI",
    moniker: "YOUTH ARCHITECT",
    role: "COACH & CERTIFIED KIDS TRAINER",
    badge: "CERTIFIED KIDS SPECIALIST",
    experience: "~4 YEARS MMA",
    record: "ACTIVE FIGHTER & YOUTH COACH",
    motto: "Shaping discipline, balance, and bully-proof confidence in the next generation.",
    bio: "Active MMA fighter holding professional certification specifically in kids' martial arts training. Crafts safe, high-engagement sessions building coordination, focus, and self-defense for ages 6–12.",
    specialties: ["Kids Self-Defense (6-12)", "BJJ & Wrestling Basics", "Coordination"],
    image: "/images/coaches/vineet-saini.jpg",
  },
];

export const TIMETABLE_SLOTS: TimetableSlot[] = [
  {
    id: "slot-0600",
    dayRange: "MON–SAT",
    timeSlot: "06:00 AM - 07:00 AM",
    session: "EARLY MORNING MMA & CONDITIONING",
    disciplineId: "mma",
    category: "MORNING",
    coach: "Aakash Saini",
    coachAlias: "Shadow",
    status: "OPEN",
  },
  {
    id: "slot-0700",
    dayRange: "MON–SAT",
    timeSlot: "07:00 AM - 08:00 AM",
    session: "MUAY THAI & EIGHT-LIMB STRIKING",
    disciplineId: "muay-thai",
    category: "MORNING",
    coach: "Vijay Saini",
    coachAlias: "A Lion",
    status: "FILLING FAST",
  },
  {
    id: "slot-0800",
    dayRange: "MON–SAT",
    timeSlot: "08:00 AM - 09:00 AM",
    session: "BOXING & 12-WEEK TRANSFORMATION",
    disciplineId: "boxing",
    category: "MORNING",
    coach: "Vikas Saini",
    coachAlias: "Lion Heart",
    status: "OPEN",
  },
  {
    id: "slot-1600",
    dayRange: "MON–SAT",
    timeSlot: "04:00 PM - 05:00 PM",
    session: "KIDS MMA & SELF-DEFENSE (AGES 6–12)",
    disciplineId: "kids",
    category: "KIDS",
    coach: "Vineet Saini",
    coachAlias: "Certified Youth",
    status: "OPEN",
  },
  {
    id: "slot-1700",
    dayRange: "MON–SAT",
    timeSlot: "05:00 PM - 06:00 PM",
    session: "KIDS WRESTLING & BJJ FOUNDATIONS",
    disciplineId: "kids",
    category: "KIDS",
    coach: "Vineet Saini",
    coachAlias: "Certified Youth",
    status: "OPEN",
  },
  {
    id: "slot-1800",
    dayRange: "MON–SAT",
    timeSlot: "06:00 PM - 07:00 PM",
    session: "WRESTLING & TAKEDOWN LAB",
    disciplineId: "wrestling",
    category: "EVENING",
    coach: "Shivam Prajapati",
    coachAlias: "10+ Cage Fights",
    status: "OPEN",
  },
  {
    id: "slot-1900",
    dayRange: "MON–SAT",
    timeSlot: "07:00 PM - 08:00 PM",
    session: "EVENING MMA PRO & FIGHT CAMP",
    disciplineId: "mma",
    category: "EVENING",
    coach: "Waris Khan",
    coachAlias: "9-3-0 // Striker",
    status: "FIGHT TEAM",
  },
  {
    id: "slot-2000",
    dayRange: "MON–SAT",
    timeSlot: "08:00 PM - 09:00 PM",
    session: "NO-GI JIU-JITSU & KICKBOXING",
    disciplineId: "jiu-jitsu",
    category: "EVENING",
    coach: "Harsh & Ankit",
    coachAlias: "Knight & Kong",
    status: "OPEN",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "vedang-sharma",
    author: "VEDANG SHARMA",
    program: "MMA & SPARRING",
    meta: "GOOGLE REVIEW // 5.0★",
    quote:
      "The coaches focus on proper basics first and slowly elevate you to an advanced level instead of rushing. When you step in to fight or spar, the coaches stand right behind you. You actually learn and grow here.",
    rating: 5,
  },
  {
    id: "shahrukh-shaik",
    author: "SHAHRUKH SHAIK",
    program: "FIGHTER DEVELOPMENT",
    meta: "GOOGLE REVIEW // 5.0★",
    quote:
      "Top notch trainers and training. Great place to learn the basics and evolve as a mature fighter. Perfect representation of the growing MMA community in India.",
    rating: 5,
  },
  {
    id: "joyeeta-kanjilal",
    author: "JOYEETA KANJILAL",
    program: "PERSONALIZED COACHING",
    meta: "GOOGLE REVIEW // 5.0★",
    quote:
      "Trainers individually guide each student and ensure no one falls behind. They pinpoint your weaker skills and give exact adjustments for rectification.",
    rating: 5,
  },
  {
    id: "kamran-hashmi",
    author: "KAMRAN HASHMI",
    program: "BATTLE TIME COMPETITIONS",
    meta: "GOOGLE REVIEW // 5.0★",
    quote:
      "Excellent coaches! They teach relentlessly and also arrange real competitions so fighters can showcase their skills inside the cage.",
    rating: 5,
  },
];

export const COMMUNITY_ARTICLE = {
  title: "THE ART OF SHOWING UP",
  author: "RUHI AHUJA",
  date: "05 NOV 2025",
  image: "/images/blog-showing-up.jpg",
  excerpt:
    "Most people's first fight is not against an opponent — it is against the myth of 'too late'. Age doesn't stop you from training. Fear does.",
  steps: [
    {
      num: "01",
      heading: "SHOWING UP",
      body: "The sound of gloves hitting pads, the hum of focus, the coach sharpening a single punch. Everyone who looks fearless on the mat started at day one. Book a trial class and step onto the canvas.",
    },
    {
      num: "02",
      heading: "BUILD THE BASICS",
      body: "Forget six-week movie montages. Real progress is cardio endurance, daily mobility, muscle-memory technique, and disciplined recovery after intense rounds.",
    },
    {
      num: "03",
      heading: "PHONE A FRIEND",
      body: "Coaches build your foundation, and your training partners remind you to keep your guard up. The Den brotherhood challenges and sharpens you every round.",
    },
    {
      num: "04",
      heading: "REDEFINE YOURSELF",
      body: "Whether you start at 25, 35, or 45 — and whether you compete or not — martial arts builds calm under pressure, posture, and quiet confidence.",
    },
    {
      num: "05",
      heading: "STAY CURIOUS",
      body: "MMA is a living conversation between Boxing, Kickboxing, Muay Thai, Wrestling, and Jiu-Jitsu. Stay a sponge on the mats.",
    },
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "DO I NEED PRIOR FIGHTING EXPERIENCE OR PEAK FITNESS TO JOIN?",
    a: "Zero prior experience is needed. Every coach is an active pro fighter who pairs absolute beginners separately from competition sparring. We teach footwork, guard, bag work, and conditioning step by step at your pace.",
  },
  {
    q: "WHAT DO I BRING FOR MY FREE 1-DAY TRIAL CLASS?",
    a: "Just comfortable athletic wear and a water bottle. Hand wraps, loaner boxing gloves, and sanitized mats are provided free at all 6 branches across Delhi NCR and Bengaluru.",
  },
  {
    q: "IS IT SAFE FOR WOMEN & KIDS (AGES 6–12)?",
    a: "Yes. We run dedicated beginner-friendly batches, Women's Self-Defense classes, and structured Kids Martial Arts batches every Monday–Saturday from 4:00 PM to 6:00 PM under strict coach supervision.",
  },
  {
    q: "HOW MUCH DOES MEMBERSHIP COST AFTER THE FREE TRIAL?",
    a: "Transparent pricing with zero hidden fees: Monthly plans start from ₹4,000 in Faridabad (₹3,500 female/kids) and ₹5,000 across Delhi NCR & Bengaluru (₹4,000 kids), with discounted 3-Month, 6-Month, and 1-Year Apex plans plus Couples rates. Zero obligation to enroll after your trial.",
  },
  {
    q: "WHICH BRANCHES OFFER MORNING & EVENING TIMINGS?",
    a: "All 6 Lion's Den academies (Amar Colony HQ, Chhatarpur, Ghaziabad, Mayur Vihar, Faridabad, and Bengaluru BTM) operate Monday–Saturday from 06:00 AM to 09:00 PM with unified coaching standards.",
  },
];

export const ARENA_GALLERY: GalleryItem[] = [
  {
    id: "gal-ring",
    src: "/images/facility-ring.jpg",
    alt: "Competition boxing ring, heavy bags, and mat space at Lion's Den Fight Club",
    title: "PRO RING & HEAVY BAG FLOOR",
    category: "FACILITY",
    disciplineId: "mma",
  },
  {
    id: "gal-about",
    src: "/images/facility-about.jpg",
    alt: "Athletes drilling technique inside Lion's Den Fight Club main arena",
    title: "COACHED SPARRING & PAD WORK",
    category: "FACILITY",
    disciplineId: "muay-thai",
  },
  {
    id: "gal-training",
    src: "/images/facility-training.jpg",
    alt: "Evening MMA conditioning and squad session at Lion's Den Amar Colony",
    title: "EVENING SQUAD CONDITIONING",
    category: "FACILITY",
    disciplineId: "mma",
  },
  {
    id: "gal-muay",
    src: "/images/programs/muay-thai.jpg",
    alt: "Muay Thai eight-limb pad striking with coach supervision",
    title: "SAWIT PHUKET MUAY THAI LINEAGE",
    category: "STRIKING",
    disciplineId: "muay-thai",
  },
  {
    id: "gal-boxing",
    src: "/images/programs/boxing.jpg",
    alt: "Technical boxing guard, footwork, and combination drills",
    title: "PRECISION BOXING MECHANICS",
    category: "STRIKING",
    disciplineId: "boxing",
  },
  {
    id: "gal-mma",
    src: "/images/programs/mma.jpg",
    alt: "Mixed Martial Arts striking to takedown transition drill",
    title: "BATTLE TIME MMA PREP",
    category: "STRIKING",
    disciplineId: "mma",
  },
  {
    id: "gal-bjj",
    src: "/images/programs/jiu-jitsu.jpg",
    alt: "Brazilian Jiu-Jitsu positional control and submission grappling on mats",
    title: "BRAZILIAN JIU-JITSU MAT LAB",
    category: "GRAPPLING & KIDS",
    disciplineId: "jiu-jitsu",
  },
  {
    id: "gal-kids",
    src: "/images/programs/kids-self-defense.jpg",
    alt: "Kids ages 6 to 12 learning martial arts discipline and self-defense",
    title: "YOUTH CONFIDENCE (AGES 6–12)",
    category: "GRAPPLING & KIDS",
    disciplineId: "kids-self-defense",
  },
];

export const PROGRAM_COMPARISON = [
  {
    id: "mma",
    discipline: "MIXED MARTIAL ARTS (MMA)",
    bestFor: "Complete all-round fighter IQ & total athleticism",
    cadence: "4–5 sessions / week",
    lineage: "Vijay Saini (MFN 1) & War Council",
  },
  {
    id: "muay-thai",
    discipline: "MUAY THAI",
    bestFor: "Devastating eight-limb striking, elbows, knees & cardio",
    cadence: "3–4 sessions / week",
    lineage: "Sawit Muay Thai Camp, Phuket",
  },
  {
    id: "boxing",
    discipline: "BOXING",
    bestFor: "Crisp hand speed, head movement & high-output conditioning",
    cadence: "3–4 sessions / week",
    lineage: "Vikas Saini ('Lion Heart')",
  },
  {
    id: "wrestling",
    discipline: "WRESTLING & GRAPPLING",
    bestFor: "Takedown dominance, core power & cage control",
    cadence: "3 sessions / week",
    lineage: "Shivam Prajapati (10+ Pro Bouts)",
  },
  {
    id: "jiu-jitsu",
    discipline: "BRAZILIAN JIU-JITSU (BJJ)",
    bestFor: "Leverage-based ground control & submission defense",
    cadence: "3 sessions / week",
    lineage: "Pro Grappling Faculty",
  },
  {
    id: "fitness",
    discipline: "FITNESS & 12-WEEK TRANSFORMATION",
    bestFor: "Measurable fat loss, lean muscle & disciplined energy",
    cadence: "4–5 sessions / week",
    lineage: "Structured Combat Strength Split",
  },
  {
    id: "kids-self-defense",
    discipline: "KIDS MARTIAL ARTS (6–12 YRS)",
    bestFor: "Confidence, anti-bullying self-defense, focus & respect",
    cadence: "3 sessions / week (4–6 PM)",
    lineage: "Vineet Saini (Certified Youth Specialist)",
  },
];
