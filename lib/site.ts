export const SITE = {
  name: "Mana Lombok",
  booking: "https://hotels.cloudbeds.com/reservation/zy0jZ1#promo=mana",
  whatsapp: "https://wa.me/6285338628659",
  phone: "+62 8533 8628 659",
  phoneHref: "tel:+6285338628659",
  email: "manalombok@gmail.com",
  address: "Jl. Baturiti I, Kuta, Pujut, Lombok Tengah, NTB 83573",
  maps: "https://www.google.com/maps/place/Mana+Retreat+and+Yoga/@-8.8878271,116.2700304,17z",
  instagram: "https://www.instagram.com/manayogaretreat",
  facebook: "https://www.facebook.com/manayogalombok",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  {
    label: "Retreats & training",
    href: "/retreats-training",
    children: [
      { label: "200H Yoga Teacher Training", href: "/yoga-teacher-training" },
      { label: "50H Traditional Hatha Training", href: "/50h-traditional-hatha-yoga-training" },
      { label: "50H Yin Yoga Teacher Training", href: "/yin-yoga-teacher-training" },
      { label: "Mana Mini Retreat", href: "/mana-mini-retreat" },
      { label: "The Renewal Retreat", href: "/the-renewal-retreat" },
    ],
  },
  {
    label: "Accommodation",
    href: "/accommodation",
    children: [
      { label: "Cabanas", href: "/accommodation#cabanas" },
      { label: "Bungalows", href: "/accommodation#bungalows" },
      { label: "Garden Rooms", href: "/accommodation#garden-rooms" },
      { label: "Luxurious Mixed Dorm", href: "/accommodation#dorm" },
      { label: "Mana Villa", href: "/accommodation#villa" },
    ],
  },
  {
    label: "Yoga",
    href: "/yoga",
    children: [
      { label: "Schedule", href: "/yoga#schedule" },
      { label: "Events", href: "/yoga#events" },
      { label: "Rates", href: "/yoga#rates" },
      { label: "Teachers", href: "/yoga#teachers" },
      { label: "Classes", href: "/yoga#classes" },
    ],
  },
  { label: "Spa", href: "/spa" },
  { label: "Restaurant", href: "/restaurant" },
  { label: "Cinema", href: "/cinema" },
  { label: "About", href: "/about" },
];
