import type { Config } from "tailwindcss";

// Tailwind is kept only for its reset (preflight); the site styles live in app/globals.css.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
export default config;
