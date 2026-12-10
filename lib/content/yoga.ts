import type { ImageKey } from "../images";

export const QUICK_FACTS: [string, string][] = [
  ["75 minutes", "Unless stated otherwise"],
  ["All levels", "No experience needed"],
  ["Drop in", "Register 15 min before"],
  ["Props provided", "Mats, blocks, bolsters"],
];

export const TIMES = ["7.20 AM", "8 AM", "10 AM", "3 PM", "5 PM", "6.30 PM"];

// [class, teacher] per time slot; empty string = no class
export const WEEK: { day: string; slots: ([string, string] | null)[] }[] = [
  { day: "Mon", slots: [["Pranayama & Meditation (30 min)", "Steph"], ["Slow Flow", "Steph"], ["Pilates Strength (60 min)", "Steph"], ["Vinyasa", "Anton"], ["Yin (60 min)", "Chacha"], ["Special event", ""]] },
  { day: "Tue", slots: [null, ["Vinyasa", "Anton"], ["Mat Pilates (60 min)", "Steph"], ["Strong Vinyasa", "Bryan"], ["Hatha", "Bryan"], ["Yin Myofascial", "Veronica"]] },
  { day: "Wed", slots: [null, ["Mat Pilates (60 min)", "Owen"], ["Vinyasa", "Anton"], ["Pilates Strength (60 min)", "Steph"], ["Slow Flow", "Anton"], ["Yin (60 min)", "Steph"]] },
  { day: "Thu", slots: [["Pranayama & Meditation (30 min)", "Chacha"], ["Vinyasa", "Chacha"], ["Mat Pilates (60 min)", "Steph"], ["Slow Flow", "Chacha"], ["Yin & Sound", "Steph"], null] },
  { day: "Fri", slots: [null, ["Slow Flow", "Chacha"], ["Mat Pilates (60 min)", "Steph"], ["Hatha", "Bryan"], ["Vinyasa", "Bryan"], ["Yin (60 min)", "Astrid"]] },
  { day: "Sat", slots: [["Pranayama & Meditation (30 min)", "Bryan"], ["Hatha", "Bryan"], ["Strong Vinyasa", "Anton"], ["Mobility & Stretch (60 min)", "Bryan"], ["Mat Pilates (60 min)", "Owen"], ["Yin (60 min)", "Chacha"]] },
  { day: "Sun", slots: [null, ["Vinyasa", "Bryan"], ["Mat Pilates (60 min)", "Astrid"], ["Slow Flow", "Anton"], ["Mat Pilates (60 min)", "Chacha"], ["Yoga Nidra (60 min)", "Chacha"]] },
];

export const SATURDAY_EXTRAS: [string, string, string][] = [
  ["09.00 – 10.15 AM", "Yoga in Bahasa with Veronica", "50K"],
  ["12.00 – 02.00 PM", "Acro Jam", "Free"],
];

export type RateTab = { id: string; label: string; rows: [string, string][]; notes: string[] };

export const RATES: RateTab[] = [
  {
    id: "visitor",
    label: "Visitor",
    rows: [["Drop-in class", "150,000"], ["Meditation", "100,000"], ["1 month unlimited", "2,000,000"]],
    notes: ["Prices in IDR. Valid for daily classes only, not workshops or special events."],
  },
  {
    id: "passes",
    label: "Class passes",
    rows: [["3 classes", "400,000"], ["5 classes", "650,000"], ["10 classes", "1,200,000"], ["20 classes", "2,000,000"]],
    notes: ["Passes are personal and non-transferable.", "The period stated on the card cannot be changed."],
  },
  {
    id: "private",
    label: "Private classes",
    rows: [["1 – 2 people", "900,000"], ["3 – 4 people", "1,000,000"], ["5 – 6 people", "1,050,000 – 1,100,000"], ["7 – 10 people", "1,150,000 – 1,300,000"], ["20 people", "1,800,000"]],
    notes: ["Up to 75 minutes with a certified Mana teacher, studio, mats and props.", "Sessions outside Mana carry a transport fee."],
  },
  {
    id: "kitas",
    label: "KITAS & Indonesian",
    rows: [["All daily class rates", "30% off"]],
    notes: ["For KITAS holders and Indonesian citizens. Please show your ID at reception."],
  },
];

export type Person = { name: string; title: string; bio: string; img: ImageKey };

export const TEACHERS: Person[] = [
  { name: "Anton", title: "E-YT 200hr", bio: "Born and raised in Lombok, Anton has taught at Mana since 2015. Strong, bendable and kind, his uplifting classes offer something to every level.", img: "t-anton" },
  { name: "Dea Putri", title: "E-RYT 500hr, YACEP", bio: "A traditional hatha and yin teacher since 2018, teaching from the lineage of the Himalayan Masters with a complete practice.", img: "t-dea" },
  { name: "Charlotte", title: "E-RYT 500, teacher trainer", bio: "Over a decade of practice and lead trainer for international teacher trainings, specialised in vinyasa, functional alignment and philosophy.", img: "t-charlotte" },
  { name: "Steph", title: "Pilates & yoga teacher", bio: "Calm, clear teaching that blends Pilates and yoga, with a focus on alignment and flow so you leave feeling good in body and mind.", img: "t-steph" },
  { name: "Chacha", title: "E-RYT 500, breathwork facilitator", bio: "A former lawyer who found balance on the mat, Chacha guides classes, retreats and transformative hypnotic breathwork.", img: "t-chacha" },
  { name: "Veronica", title: "Yoga teacher", bio: "Yogi, climber and environmentalist with nearly 15 years of practice across hatha, vinyasa, yin and Anusara, with a nurturing style.", img: "t-veronica" },
  { name: "Bryan", title: "E-RYT 200", bio: "From Flores, Bryan teaches dynamic vinyasa to restorative yin and yoga nidra, bringing balance and harmony to every level.", img: "t-bryan" },
  { name: "Tiph", title: "Pilates, E-RYT 350, breathwork", bio: "A trauma-informed teacher weaving somatic awareness, breathwork and movement-based self-inquiry into power yoga and vinyasa.", img: "t-tiph" },
];

export type YogaClass = { name: string; group: "Breath & stillness" | "Movement & strength"; text: string };

export const CLASSES: YogaClass[] = [
  { name: "Pranayama & Meditation", group: "Breath & stillness", text: "Breathing exercises and meditation to quiet the mind, build focus and observe thoughts without judgment." },
  { name: "Hatha Yoga", group: "Movement & strength", text: "Traditional postures held longer, with breath and meditation, to build strength, stability and awareness." },
  { name: "Vinyasa", group: "Movement & strength", text: "A flowing practice linking breath with movement to build strength, balance and a steady rhythm." },
  { name: "Strong Vinyasa", group: "Movement & strength", text: "A stronger flow with arm balances, inversions and backbends for experienced practitioners." },
  { name: "Slow Flow", group: "Movement & strength", text: "Gentle, unhurried movement with time to explore each posture and release tension." },
  { name: "Aerial Yoga", group: "Movement & strength", text: "A hammock supports stretching, strength and playful inversions." },
  { name: "Yin Yoga", group: "Breath & stillness", text: "Long, supported holds that soften connective tissue. Also as Yin & Sound and Yin Myofascial." },
  { name: "Yoga Nidra", group: "Breath & stillness", text: "A guided meditation between waking and sleep for deep rest and release." },
  { name: "Mat Pilates", group: "Movement & strength", text: "Controlled exercises for core stability, posture and alignment." },
  { name: "Pilates Strength", group: "Movement & strength", text: "Mat Pilates with heavier weights and a slower pace to build muscular strength." },
  { name: "Mobility Stretch", group: "Movement & strength", text: "Mindful stretching and flowing exercises for flexibility and joint mobility." },
  { name: "Surf Stretch", group: "Movement & strength", text: "Releases the spine, shoulders, hips and hamstrings to support recovery after surfing." },
];
