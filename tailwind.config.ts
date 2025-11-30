import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        sand: "#F3F4F6",
        accent: "#F97316",
        moss: "#D0F0C0",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(15, 23, 42, 0.25)",
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 20% 20%, rgba(249, 115, 22, 0.15), transparent 25%), radial-gradient(circle at 80% 0%, rgba(45, 212, 191, 0.18), transparent 25%), radial-gradient(circle at 50% 80%, rgba(99, 102, 241, 0.2), transparent 30%)",
      },
    },
  },
  plugins: [],
};

export default config;
