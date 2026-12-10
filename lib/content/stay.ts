import type { ImageKey } from "../images";

export type Room = {
  id: string;
  name: string;
  price: string;
  priceIdr: string;
  text: string;
  specs: string[];
  imgs: [ImageKey, ImageKey, ImageKey, ImageKey];
};

export const ALL_INCLUSIVE = [
  "Unlimited yoga at Mana",
  "Full breakfast",
  "Mana tote bag",
  "15% off special events and workshops",
  "1 × 60-min massage per 3-night stay",
];

export const ROOMS: Room[] = [
  {
    id: "cabanas",
    name: "Cabanas",
    price: "From €114 per night",
    priceIdr: "1,950,000 IDR",
    text: "Spacious cabanas for 2 or 3 guests, each with a private garden, a balcony with pool views and a large outdoor bathroom with tropical shower and bathtub.",
    specs: ["King or 2 single beds", "Sofa bed for a third guest", "Hot shower & bathtub", "Poolside views", "AC & fan", "Kettle & mini fridge"],
    imgs: ["cabana-ext", "cabana-bed", "cabana-bath", "cabana-relax"],
  },
  {
    id: "bungalows",
    name: "Bungalows",
    price: "From €114 per night",
    priceIdr: "1,950,000 IDR",
    text: "Standalone bungalows for up to 3 guests, designed for privacy, with a king bed, a sofa bed and a private terrace onto the tropical garden and pool.",
    specs: ["1 king bed", "Sofa bed for a third guest", "Private terrace", "Outdoor bathroom", "AC & fan", "Garden & pool views"],
    imgs: ["bungalow-ext", "bungalow-room", "bungalow-bath", "bungalow-path"],
  },
  {
    id: "garden-rooms",
    name: "Garden Rooms",
    price: "From €96 per night",
    priceIdr: "1,650,000 IDR",
    text: "Modern comfort at an easy price: each room has its own private outdoor bathroom, AC and hot water, looking out over our tropical garden.",
    specs: ["King or 2 single beds", "Private outdoor bathroom", "Hot shower", "Garden views", "AC & fan", "Free drinking water"],
    imgs: ["garden-room-ext", "garden-room-bed", "garden-room-front", "garden-room-pool"],
  },
  {
    id: "dorm",
    name: "Luxurious Mixed Dorm",
    price: "From €45 per night",
    priceIdr: "790,000 IDR",
    text: "Ten built-in beds designed for comfort and privacy, each with its own power outlet, fan, light and privacy curtain.",
    specs: ["Large 120cm dorm bed", "Privacy curtain", "Two dorm-only bathrooms", "Bag locker and key", "AC & hot water", "Garden views"],
    imgs: ["dorm-1", "dorm-2", "dorm-garden", "dorm-bath"],
  },
  {
    id: "villa",
    name: "Mana Villa",
    price: "From €155 per night",
    priceIdr: "2,500,000 IDR",
    text: "Four bedrooms, indoor and outdoor living, a modern kitchen and a terrace onto a private garden with its own swimming pool. Long-stay rates on request.",
    specs: ["2 large + 2 loft bedrooms", "1 king, 2 queen, 3 single beds", "Private swimming pool", "Outdoor bathtub", "Modern kitchen", "2 bathrooms"],
    imgs: ["villa-ext", "villa-living", "villa-bed", "villa-kitchen"],
  },
];
