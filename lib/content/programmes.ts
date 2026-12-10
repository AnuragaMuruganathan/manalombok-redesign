import type { ImageKey } from "../images";

export type PriceRow = { label: string; early: string; normal: string };
export type PriceRoom = { room: string; note: string; rows: PriceRow[] };
export type Teacher = { name: string; title: string; bio: string; img: ImageKey };
export type ScheduleDay = { day: string; items: [string, string][] };

export type Programme = {
  slug: string;
  name: string;
  short: string;
  duration: string;
  dates: string[];
  from: string;
  summary: string;
  hero: { img: ImageKey; variant: "split" | "full" | "arch" | "stack" | "frame"; second?: ImageKey; third?: ImageKey };
  card: ImageKey;
  pillars: { title: string; text: string }[];
  pillarImg: ImageKey;
  priceImg?: ImageKey;
  incImg?: ImageKey;
  includes: string[];
  curriculum?: { title: string; items: string[] };
  audience?: { title: string; items: string[] };
  prices: PriceRoom[];
  priceNote: string;
  schedule?: { title: string; rows: [string, string][]; note?: string };
  days?: ScheduleDay[];
  teachers: Teacher[];
  quotes?: { text: string; by: string }[];
  badge?: "rys200" | "yacep";
};

const DORM = "Luxurious Community Dorm";
const GARDEN = "Garden Room";
const CABANA = "Cabana";
const NONE = "No accommodation";

export const PROGRAMMES: Programme[] = [
  {
    slug: "yoga-teacher-training",
    name: "200H Yoga Teacher Training",
    short: "200H Yoga Teacher Training",
    duration: "23 days, 22 nights",
    dates: ["1 – 23 Mar 2027", "17 May – 8 Jun 2027"],
    from: "From €2,700 per person",
    summary:
      "Deepen your practice and learn to guide others with Mana's Vinyasa Yoga Teacher Training in tropical Kuta, Lombok. Earn the credentials to teach worldwide.",
    hero: { img: "ytt-circle", variant: "split", second: "ytt-group", third: "ytt-pair" },
    card: "ytt-circle",
    pillars: [
      { title: "Up to 16 students", text: "A close community where everyone gets real individual attention." },
      { title: "Experienced teachers", text: "A lead mentor from start to finish, plus guest teachers from the Mana team." },
      { title: "Beyond the physical", text: "Weave asana, pranayama, meditation and philosophy into whole classes." },
      { title: "Personal guidance", text: "Practice teaching with feedback until your own voice feels natural." },
    ],
    pillarImg: "inhale-exhale",
    incImg: "class-flow",
    includes: [
      "All course materials including yoga manual",
      "Yoga Alliance certification",
      "23 days / 22 nights in the room of your choice",
      "Daily nutritious breakfast and lunch",
      "Airport pick-up and drop-off",
      "1 × 60-minute massage in our spa",
      "Welcome and closing circle with dinner",
      "Mana goodie bag",
    ],
    curriculum: {
      title: "Curriculum",
      items: [
        "Yoga history, philosophy & mythology",
        "Functional anatomy for teachers",
        "Posture lab of 50+ asana",
        "Pranayama and meditation",
        "Intelligent sequencing and theming",
        "Injury management & prevention",
        "Energy anatomy: koshas, chakras, vayus",
        "Sanskrit and mantra",
        "Introduction to yin and hatha yoga",
        "Ayurveda with a 1:1 consultation",
        "Business of yoga",
        "Practice teaching with feedback",
      ],
    },
    prices: [
      { room: DORM, note: "One person per booking", rows: [{ label: "Per person", early: "54,500,000 IDR (€2,704)", normal: "58,500,000 IDR (€2,912)" }] },
      {
        room: GARDEN,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "75,500,000 IDR (€3,744)", normal: "79,500,000 IDR (€3,952)" },
          { label: "Double, 2 people", early: "122,500,000 IDR (€6,058)", normal: "130,500,000 IDR (€6,474)" },
        ],
      },
      {
        room: CABANA,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "80,000,000 IDR (€3,952)", normal: "84,000,000 IDR (€4,160)" },
          { label: "Double, 2 people", early: "127,500,000 IDR (€6,318)", normal: "135,500,000 IDR (€6,786)" },
        ],
      },
      { room: NONE, note: "All sessions, no stay on site", rows: [{ label: "Per person", early: "45,000,000 IDR (€2,236)", normal: "49,000,000 IDR (€2,444)" }] },
    ],
    priceNote: "Early bird: March training book before 1 Jan 2027, May training before 17 Mar 2027. 10% off for KITAS & KTP holders. Official price in IDR.",
    schedule: {
      title: "A training day",
      rows: [
        ["07:00 – 09:30", "Morning practice"],
        ["09:30 – 10:30", "Breakfast"],
        ["10:30 – 12:30", "Philosophy, anatomy, Ayurveda"],
        ["12:30 – 14:00", "Lunch break"],
        ["14:00 – 16:00", "Posture lab, practice teaching"],
        ["16:30 – 18:00", "Evening practice"],
      ],
      note: "Saturday ends at 3 PM. Sunday is your day off.",
    },
    teachers: [
      {
        name: "Charlotte Beyer",
        title: "Lead teacher, E-RYT 500",
        bio: "Lead trainer of more than 20 accredited teacher trainings, rooted in hatha with a specialisation in vinyasa, functional alignment and intelligent sequencing.",
        img: "t-charlotte",
      },
    ],
    badge: "rys200",
  },
  {
    slug: "50h-traditional-hatha-yoga-training",
    name: "50H Traditional Hatha Yoga Teacher Training with Applied Ayurveda",
    short: "50H Traditional Hatha Training",
    duration: "7 days, 6 nights",
    dates: ["2 – 8 Jul 2026"],
    from: "From €976 per person",
    summary:
      "Learn the unswerving teaching of Traditional Hatha Yoga with applied Ayurveda, and strengthen your practice with ancient source wisdom.",
    hero: { img: "shala-wide", variant: "full" },
    card: "t-dea-sit",
    pillars: [
      { title: "Limited to 10 students", text: "Small enough that every student is seen and guided." },
      { title: "Ancient source wisdom", text: "Classical Hatha foundations with essential Ayurvedic principles." },
      { title: "Unlock your capacity", text: "Teach a grounded traditional class: asana, pranayama, meditation." },
      { title: "Ongoing support", text: "A personal 1-on-1 Ayurvedic consultation with an expert." },
    ],
    pillarImg: "shala-class",
    incImg: "breath-hands",
    includes: [
      "All course materials including yoga manual",
      "Yoga Alliance YACEP certification",
      "7 days / 6 nights in the room of your choice",
      "Daily nutritious breakfast",
      "Opening circle lunch and closing dinner",
      "Airport or harbour pick-up and drop-off",
      "1-on-1 Ayurvedic consultation",
      "Mana goodie bag",
    ],
    curriculum: {
      title: "Curriculum",
      items: [
        "Samkhya philosophy",
        "Systematic Hatha progression",
        "Asana, pranayama, bandhas, mudras, mantra",
        "Kriya meditation",
        "Ayurveda: constitution, balance, digestive fire",
        "Sequencing with Ayurvedic principles",
        "The five prana vayus",
        "Yogic breathing for the nervous system",
        "40-day sadhana preparation",
      ],
    },
    prices: [
      { room: DORM, note: "One person per booking", rows: [{ label: "Per person", early: "Rp 21,630,000 (€1,092)", normal: "Rp 24,630,000 (€1,244)" }] },
      {
        room: GARDEN,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Single", early: "Rp 27,930,000 (€1,411)", normal: "Rp 30,930,000 (€1,562)" },
          { label: "Double", early: "Rp 47,610,000 (€2,405)", normal: "Rp 50,610,000 (€2,556)" },
        ],
      },
      {
        room: CABANA,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Single", early: "Rp 28,830,000 (€1,456)", normal: "Rp 31,830,000 (€1,608)" },
          { label: "Double", early: "Rp 48,510,000 (€2,450)", normal: "Rp 51,510,000 (€2,602)" },
        ],
      },
      { room: NONE, note: "All sessions, no stay on site", rows: [{ label: "Per person", early: "Rp 19,320,000 (€976)", normal: "Rp 22,320,000 (€1,127)" }] },
    ],
    priceNote: "Early bird until 2 June 2026. Official price in IDR.",
    schedule: {
      title: "A training day",
      rows: [
        ["07:00 – 09:00", "Morning practice & meditation"],
        ["09:00 – 10:00", "Breakfast"],
        ["10:00 – 12:30", "Philosophy, anatomy, bandhas, gunas, Ayurveda"],
        ["12:30 – 14:00", "Lunch break"],
        ["14:00 – 16:30", "Alignment, sequencing, teaching"],
        ["16:45 – 18:00", "Nidra, restorative, sound bath"],
      ],
    },
    teachers: [
      {
        name: "Dea Putri",
        title: "Lead teacher, E-RYT 500, YACEP",
        bio: "A traditional Hatha teacher rooted in daily sadhana and the Himalayan lineage, known for clear structure, strong foundations and high standards.",
        img: "t-dea-sit",
      },
      {
        name: "Justin Robertshaw",
        title: "Guest teacher, Ayurveda",
        bio: "Brings practical Ayurvedic insight to the training and leads the personal 1-on-1 consultations.",
        img: "t-justin",
      },
    ],
    badge: "yacep",
  },
  {
    slug: "yin-yoga-teacher-training",
    name: "50H Yin Yoga Teacher Training",
    short: "50H Yin Yoga Teacher Training",
    duration: "7 days, 6 nights",
    dates: ["25 – 31 Mar 2027", "10 – 16 Jun 2027"],
    from: "From €955 per person",
    summary:
      "A 7-day Yin Yoga training with Dea Putri exploring philosophy, meridian theory, sequencing, meditation, pranayama and teaching methodology.",
    hero: { img: "yin-hero", variant: "arch", second: "journalling" },
    card: "yin-class",
    pillars: [
      { title: "Tranquil learning space", text: "Lush tropical gardens made for deep learning and self-discovery." },
      { title: "In-depth training", text: "Postures, functional anatomy, the energetic body and sequencing." },
      { title: "Integrated approach", text: "Pranayama, sound bath and meditation woven into your teaching." },
      { title: "Embody yin", text: "Stillness, patience and surrender, practised as well as taught." },
    ],
    pillarImg: "yin-class",
    incImg: "t-chacha",
    includes: [
      "All course materials including Yin manual",
      "Yoga Alliance YACEP certification",
      "7 days / 6 nights in the room of your choice",
      "Daily nutritious breakfast",
      "Airport or harbour pick-up and drop-off",
      "Opening circle lunch and closing dinner",
      "Mana goodie bag",
    ],
    curriculum: {
      title: "Curriculum",
      items: [
        "Yin / yang philosophy",
        "Postures, alignment, functional anatomy",
        "Yin yoga history",
        "Vayus, myofascia, meridians, nervous system",
        "Teaching methodology",
        "Sequencing and theming",
        "Meditation and pranayama",
        "Using props safely",
        "Teaching practicum",
        "Sound bath workshop",
      ],
    },
    audience: {
      title: "Who it is for",
      items: [
        "Teachers adding Yin to their classes",
        "Yin teachers deepening Daoist foundations",
        "Dedicated practitioners going beyond a regular class",
      ],
    },
    prices: [
      { room: DORM, note: "One person per booking", rows: [{ label: "Per person", early: "21,150,000 IDR (€1,032)", normal: "24,150,000 IDR (€1,178)" }] },
      {
        room: GARDEN,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "27,750,000 IDR (€1,354)", normal: "30,750,000 IDR (€1,500)" },
          { label: "Double, 2 people", early: "46,800,000 IDR (€2,283)", normal: "49,800,000 IDR (€2,429)" },
        ],
      },
      {
        room: CABANA,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "28,650,000 IDR (€1,398)", normal: "31,650,000 IDR (€1,544)" },
          { label: "Double, 2 people", early: "47,700,000 IDR (€2,327)", normal: "50,700,000 IDR (€2,473)" },
        ],
      },
      { room: NONE, note: "All sessions, no stay on site", rows: [{ label: "Per person", early: "17,350,000 IDR (€846)", normal: "20,350,000 IDR (€993)" }] },
    ],
    priceNote: "Early bird ends 25 Feb 2027 for March and 10 May 2027 for June. A year of consistent practice is recommended.",
    schedule: {
      title: "A training day",
      rows: [
        ["07:00 – 09:00", "Yang / yin, pranayama & meditation"],
        ["09:00 – 10:00", "Breakfast"],
        ["10:00 – 12:30", "Philosophy & history"],
        ["12:30 – 14:30", "Lunch break"],
        ["14:30 – 16:30", "Adjustment, sequencing, teaching"],
        ["16:45 – 18:00", "Yin, yin & nidra, yin & sound"],
      ],
    },
    teachers: [
      {
        name: "Dea Putri",
        title: "Lead teacher, E-RYT 500, YACEP",
        bio: "A traditional hatha and yin teacher since 2018, teaching from the lineage of the Himalayan Masters with a complete practice of asana, pranayama and meditation.",
        img: "t-dea-sit",
      },
    ],
    badge: "yacep",
  },
  {
    slug: "mana-mini-retreat",
    name: "Mana Mini Retreat",
    short: "Mana Mini Retreat",
    duration: "4 days, 3 nights",
    dates: ["12 – 15 Oct 2026", "27 – 30 Nov 2026"],
    from: "From €437 per person",
    summary:
      "Four days to slow down, connect with nature and breathe deeper. Grounding vinyasa, yin and sound, guided breathwork and a closing cacao celebration.",
    hero: { img: "mini-circle", variant: "stack", second: "breath-lying", third: "sound-bowls" },
    card: "mini-circle",
    pillars: [
      { title: "Breath at the heart", text: "Learn to use the breath to regulate your nervous system." },
      { title: "Short enough to say yes", text: "Long enough to feel something soften, without moving your whole world." },
      { title: "No pressure", text: "No need to be good at yoga. Just space, breath and rest." },
      { title: "Held in nature", text: "A green and quiet corner of Lombok, with a beach outing." },
    ],
    pillarImg: "shala-class",
    priceImg: "t-chacha",
    incImg: "breath-hands",
    includes: [
      "4 days / 3 nights at Mana",
      "Daily breakfast",
      "Daily vinyasa and breathwork",
      "Silent morning and sunrise meditation",
      "2 group dinners",
      "Hypnotic breathwork session",
      "1 × 90-minute massage at Mana Spa",
      "Beach outing",
      "Airport or harbour transfers",
      "Mana goodie bag",
    ],
    prices: [
      {
        room: GARDEN,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "12,900,000 IDR (€629)", normal: "14,900,000 IDR (€727)" },
          { label: "Double, 2 people", early: "21,600,000 IDR (€1,053)", normal: "23,600,000 IDR (€1,151)" },
        ],
      },
      {
        room: CABANA,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "13,350,000 IDR (€651)", normal: "15,350,000 IDR (€749)" },
          { label: "Double, 2 people", early: "22,000,000 IDR (€1,073)", normal: "24,000,000 IDR (€1,170)" },
        ],
      },
      { room: DORM, note: "One person per booking", rows: [{ label: "Per person", early: "9,750,000 IDR (€475)", normal: "11,750,000 IDR (€573)" }] },
      { room: NONE, note: "All sessions, no stay on site", rows: [{ label: "Per person", early: "8,100,000 IDR (€395)", normal: "10,100,000 IDR (€492)" }] },
    ],
    priceNote: "Early bird ends 28 Sep 2026 (October) and 13 Nov 2026 (November). A 30% deposit confirms your spot.",
    days: [
      { day: "Day 1", items: [["2:00 PM", "Check-in and settle"], ["3:00 PM", "Welcome circle"], ["5:00 PM", "Breathwork"], ["7:00 PM", "Dinner at Mana"]] },
      { day: "Day 2", items: [["8:00 AM", "Vinyasa flow & journaling"], ["10:00 AM", "Breakfast"], ["1:00 PM", "Beach outing"], ["5:00 PM", "Hypnotic breathwork"]] },
      { day: "Day 3", items: [["5:30 AM", "Silent morning walk"], ["9:00 AM", "Slow flow & breathwork"], ["11:00 AM", "Brunch"], ["5:00 PM", "Cacao celebration"], ["7:00 PM", "Group dinner"]] },
      { day: "Day 4", items: [["11:00 AM", "Closing circle"]] },
    ],
    teachers: [
      {
        name: "Charlotte de Wouters (Chacha)",
        title: "E-RYT 500, breathwork facilitator",
        bio: "A former lawyer who found balance through yoga, Chacha now guides retreats and trainings worldwide and facilitates transformative hypnotic breathwork.",
        img: "t-chacha-beach",
      },
    ],
    quotes: [
      { text: "The hypnotic breathwork was my favourite moment. A moment where I was able to truly, deeply let go.", by: "Retreat guest" },
      { text: "Feeling safe, heard, understood, taken care of. Chacha guided us with such clarity and kindness.", by: "Retreat guest" },
      { text: "Don't hesitate. It's only four days, it's affordable, and you discover so many practices.", by: "Retreat guest" },
    ],
  },
  {
    slug: "the-renewal-retreat",
    name: "The Renewal Retreat",
    short: "The Renewal Retreat",
    duration: "6 days, 5 nights",
    dates: ["24 – 29 Sep 2026"],
    from: "From €960 per person",
    summary:
      "Six days of Pilates, yoga, breathwork and inner work in a tropical paradise, to gain clarity, release and create lasting change. Limited to 15 participants.",
    hero: { img: "renewal-reach", variant: "frame", second: "renewal-garden", third: "breath-hands" },
    card: "renewal-garden",
    pillars: [
      { title: "Daily movement", text: "Mat Pilates, vinyasa, slow flow and yin to renew the body." },
      { title: "Sound & breath", text: "Sound healing and hypnotic breathwork to let go and move forward." },
      { title: "Journey to clarity", text: "Four workshops on values, release, gratitude and designing your life." },
      { title: "Island experiences", text: "A restorative beach day and a sunset excursion around Lombok." },
    ],
    pillarImg: "journalling",
    priceImg: "shala-wide",
    incImg: "class-teacher",
    includes: [
      "5-night stay at Mana Lombok",
      "Daily breakfasts & dinners",
      "Daily Pilates & yoga for all levels",
      "Self-discovery & journaling workshops",
      "Sound healing & hypnotic breathwork",
      "Nature and sunset excursions",
      "60-minute spa treatment",
      "Airport transfers",
      "Goodie bag",
    ],
    audience: {
      title: "For those who want to",
      items: ["Feel like themselves again", "Find relief from a busy lifestyle", "Gain clarity on what comes next"],
    },
    prices: [
      {
        room: GARDEN,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "24,000,000 IDR (€1,230)", normal: "28,000,000 IDR (€1,435)" },
          { label: "Double, 2 people", early: "41,500,000 IDR (€2,130)", normal: "45,500,000 IDR (€2,335)" },
        ],
      },
      {
        room: CABANA,
        note: "Up to 2 people per booking",
        rows: [
          { label: "Private, 1 person", early: "24,750,000 IDR (€1,270)", normal: "28,750,000 IDR (€1,475)" },
          { label: "Double, 2 people", early: "42,250,000 IDR (€2,165)", normal: "48,250,000 IDR (€2,475)" },
        ],
      },
      { room: DORM, note: "One person per booking", rows: [{ label: "Per person", early: "18,750,000 IDR (€960)", normal: "22,750,000 IDR (€1,165)" }] },
      { room: NONE, note: "All sessions, no stay on site", rows: [{ label: "Per person", early: "Rp 16,250,000 (€835)", normal: "Rp 20,250,000 (€1,040)" }] },
    ],
    priceNote: "Early bird price until 31 July 2026. Limited to 15 participants.",
    teachers: [
      {
        name: "Steph Mahoney",
        title: "Yoga & Pilates instructor, retreat leader",
        bio: "Steph blends strength with softness and believes in journaling as a tool for transformation, guiding you through movement and reflection.",
        img: "t-steph-m",
      },
    ],
    quotes: [
      { text: "A perfect balance of yoga and Pilates combined with breathwork, meditation, journaling, free time and social activities.", by: "Amber" },
      { text: "At a very challenging time in my life the renewal retreat felt like a pause, a reset and a recharge.", by: "Annabel" },
    ],
  },
];

export const programme = (slug: string) => PROGRAMMES.find((p) => p.slug === slug)!;
