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
  coordinates: string;
  isHQ?: boolean;
  pricing: BranchPricingTier[];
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
    coordinates: "28.5594° N, 77.2409° E",
    isHQ: true,
    pricing: DELHI_NCR_STANDARD_PRICING,
  },
  {
    id: "chhatarpur",
    name: "CHHATARPUR",
    city: "SOUTH DELHI",
    shortLabel: "CHHATARPUR",
    address: "Kh 619/7 min, opp. Tivoli Garden, Block A1, Chhatarpur, New Delhi 110074",
    coordinates: "28.4962° N, 77.1847° E",
    pricing: DELHI_NCR_STANDARD_PRICING,
  },
  {
    id: "ghaziabad",
    name: "GHAZIABAD",
    city: "UTTAR PRADESH",
    shortLabel: "GHAZIABAD",
    address: "C-39 RDC, Lion's Den, Raj Nagar, Ghaziabad, Uttar Pradesh 201002",
    coordinates: "28.6757° N, 77.4433° E",
    pricing: DELHI_NCR_STANDARD_PRICING,
  },
  {
    id: "mayur-vihar",
    name: "MAYUR VIHAR",
    city: "EAST DELHI",
    shortLabel: "MAYUR VIHAR",
    address: "Mayur Vihar Combat Center, East Delhi (Contact +91 98997 62760 for gate access)",
    coordinates: "28.6078° N, 77.2941° E",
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
    coordinates: "28.4610° N, 77.3007° E",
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
    coordinates: "12.9166° N, 77.6101° E",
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
