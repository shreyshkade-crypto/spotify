/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  corePlugins: {
    // The existing Spotify app already defines its own `.container` class
    // (sidebar + main flex layout) in index.css. Tailwind's `container`
    // utility would collide with that selector, so it's disabled — the
    // landing page uses explicit padding/width classes instead.
    container: false,
    // Preflight resets element defaults (margins, headings, etc.) globally.
    // Since Vite injects all imported CSS into one global stylesheet, an
    // enabled preflight would silently restyle the existing Spotify pages
    // too. It's disabled here so Tailwind only adds utility classes,
    // leaving the current app's look untouched.
    preflight: false,
  },
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Instrument Serif'", "serif"],
        body: ["'Barlow'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
