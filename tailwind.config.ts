import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#6366f1",
          secondary: "#ec4899",
          light: "#f0f4ff",
          dark: "#1e293b",
        },
      },
    },
  },
  plugins: [],
};
export default config;
