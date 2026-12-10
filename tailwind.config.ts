import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          crimson: "#E11D48",
          teal: "#0891B2",
          slate: "#0F172A",
          surface: "#F8FAFC",
        },
      },
    },
  },
  plugins: [],
};

export default config;
