export type Barber = {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  rating: number;
  avatar: string;
  bio: string;
};

export const barbers: Barber[] = [
  {
    id: "noah",
    name: "Noah Carter",
    title: "Creative Director",
    specialties: ["textured fades", "photo-ready styling"],
    rating: 4.9,
    avatar: "/avatars/noah.svg",
    bio: "Shot behind fashion campaigns and keeps the shop’s looks ahead of trend.",
  },
  {
    id: "mila",
    name: "Mila Stone",
    title: "Beard Architect",
    specialties: ["hot towel", "sculpted beards"],
    rating: 4.8,
    avatar: "/avatars/mila.svg",
    bio: "Designs sharp, face-balanced beards with a ritualist’s attention to detail.",
  },
  {
    id: "leo",
    name: "Leo Harper",
    title: "Finishing Specialist",
    specialties: ["scissor work", "color blending"],
    rating: 4.95,
    avatar: "/avatars/leo.svg",
    bio: "Precision cutter who finishes every visit with tailored product guidance.",
  },
];
