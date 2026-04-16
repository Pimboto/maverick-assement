// Tailwind CSS v4 is configured through PostCSS.
// HeroUI v3 requires Tailwind v4 — do NOT downgrade to v3.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
