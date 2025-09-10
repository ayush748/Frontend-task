// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2F80ED",        // main blue used in header actions
        headerBlue: "#2E76F4",     // header background (hero)
        badgeFever: "#FF6B6B",
        badgeHeadache: "#FFB74D",
        badgeSore: "#F7DC6F",
        badgeRash: "#FF8AB6",
        badgeSprain: "#6EE7B7",
        badgeEar: "#70C5FF",
        badgeSinus: "#BDBDBD",
        muted: "#6B7280",
      },
      boxShadow: {
        card: "0 6px 20px rgba(31,45,61,0.06)",
      },
      borderRadius: {
        xl2: "12px",
      },
    },
  },
  plugins: [],
};
