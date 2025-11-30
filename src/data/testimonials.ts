export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Fastest booking flow I’ve used. I locked a spot with Mila in under a minute and got text reminders that felt premium.",
    name: "Chris Delgado",
    role: "Product Designer",
  },
  {
    quote: "The membership perks and aftercare plan made me switch shops. The dashboard keeps my past looks so I can repeat them on demand.",
    name: "Aaron Patel",
    role: "Photographer",
  },
  {
    quote: "The VIP session feels like a private studio. Payments are painless and I get receipts that plug straight into my expensing app.",
    name: "Jessica Wu",
    role: "Creative Producer",
  },
];
