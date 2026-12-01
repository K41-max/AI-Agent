import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f1115",
        foreground: "#e6e6e6",
        muted: "#8a8f98",
        accent: "#4f8cff",
        border: "#23262d",
      },
    },
  },
  plugins: [],
};
export default config;
