export type Service = {
  id: string;
  name: string;
  duration: number;
  price: number;
  description: string;
  tags?: string[];
};

export const services: Service[] = [
  {
    id: "precision-cut",
    name: "Precision Cut",
    duration: 45,
    price: 55,
    description: "Tailored cut with razor finish, hot towel, and style coaching for your routine.",
    tags: ["razor fade", "style consult"],
  },
  {
    id: "beard-detailing",
    name: "Beard Detailing",
    duration: 30,
    price: 35,
    description: "Line-up, conditioning, and hot-steam treatment crafted for your face shape.",
    tags: ["steam", "conditioning"],
  },
  {
    id: "signature-package",
    name: "Signature Package",
    duration: 75,
    price: 95,
    description: "Cut + beard detail, scalp cleanse, and stress-relief massage for a full reset.",
    tags: ["full reset", "most booked"],
  },
  {
    id: "vip-grooming",
    name: "VIP Grooming",
    duration: 90,
    price: 140,
    description: "After-hours private session, fragrance finish, and product kit to take home.",
    tags: ["private", "products"],
  },
];
