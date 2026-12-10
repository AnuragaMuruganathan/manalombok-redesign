export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; label: string; items: Faq[] };

export const FAQS: FaqGroup[] = [
  {
    id: "arrive",
    label: "Before you arrive",
    items: [
      { q: "Why visit Lombok?", a: "An off-the-beaten-track island east of Bali, with pristine landscapes, open roads and world-class surf from April to November." },
      { q: "Do I need a visa?", a: "Many nationalities can travel visa-free for 30 days (not extendable). Your passport must be valid for at least 6 months from arrival." },
      { q: "Can I stay longer than 30 days?", a: "Apply for a 60-day tourist visa before travelling, or a Visa-on-Arrival at the airport (about $35 USD), which can be extended." },
      { q: "What should I pack?", a: "Light clothes, easy-to-remove sandals and an umbrella in rainy season (November to April). Cover shoulders and knees away from the beach." },
      { q: "What is the weather like?", a: "20 to 33°C all year. Rains from December to March usually pass quickly; June to September is dry with low humidity." },
    ],
  },
  {
    id: "getting-here",
    label: "Getting here",
    items: [
      { q: "How do I get to Lombok?", a: "A 30-minute flight or 1.5-hour fast boat from Bali, or about 3 hours' flight from Singapore or Perth." },
      { q: "How do I get to Mana from the airport?", a: "About 20 minutes from Lombok Praya International. We arrange pick-up for 200,000 IDR each way; email us your flight details." },
      { q: "Can I come from Bali by boat?", a: "Fast boat Padangbai to Bangsal (about 1.5 hours), then pick-up for 550,000 IDR. Or the slow ferry to Lembar, then pick-up for 400,000 IDR." },
      { q: "How do I reach the Gili Islands?", a: "We arrange a drop-off at Bangsal harbour (about 2 hours, 550,000 IDR), then a public or private boat across." },
      { q: "How do I get around?", a: "Kuta is walkable and the beach is close. Motorbikes are 60,000 IDR a day, cars 400,000 IDR; reception can arrange drivers and tours." },
    ],
  },
  {
    id: "stay",
    label: "Your stay",
    items: [
      { q: "What is included in the room rate?", a: "10% tax, Wi-Fi, breakfast, unlimited yoga classes, AC, hot water, drinking water, a safe and free cinema entry." },
      { q: "Can I cancel my booking?", a: "Yes. Let us know by email or phone as soon as possible, and check your booking email for the cancellation policy." },
      { q: "Can I store my bags?", a: "Free luggage storage up to 24 hours before or after your stay, with showers and changing rooms after checkout." },
      { q: "When is breakfast served?", a: "Breakfast is included and served from 7 to 11 AM every day." },
      { q: "Are pets allowed?", a: "Unfortunately, pets are not allowed." },
    ],
  },
  {
    id: "yoga",
    label: "Yoga & facilities",
    items: [
      { q: "Are yoga classes included?", a: "Yes, daily classes are included in your room rate. Guests get 15% off events and workshops." },
      { q: "Do I need to book classes?", a: "No. Classes are drop-in: arrive 15 minutes early to register." },
      { q: "Should I bring a mat?", a: "You're welcome to, but we provide mats, blocks, bolsters, straps and blankets." },
      { q: "Is there a pool, spa and restaurant?", a: "Yes. The shala, pool, spa and vegetarian restaurant are all on the property." },
      { q: "Is there laundry and Wi-Fi?", a: "On-site laundry is available for a fee, and Wi-Fi is free throughout the retreat." },
    ],
  },
];
