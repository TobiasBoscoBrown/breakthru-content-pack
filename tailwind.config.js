/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F6F2ED",
        ink: "#1A1615",
        inkSoft: "#453F3D",
        brand: "#3667A4",
        brandDark: "#2B538A",
        lavender: "#EDDFF7",
        peach: "#FDE7DE",
        mint: "#DFF4DE",
        gold: "#F2C577",
        sky: "#AED0F9",
      },
      fontFamily: {
        sans: ['Figtree', 'Nunito', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'Figtree', 'system-ui', 'sans-serif'],
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(26,22,21,0.18)",
        softer: "0 4px 20px -8px rgba(26,22,21,0.12)",
        lift: "0 18px 50px -20px rgba(26,22,21,0.28)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0) rotate(var(--rot,0deg))" },
          "50%": { transform: "translateY(-14px) rotate(var(--rot,0deg))" },
        },
        floatySlow: {
          "0%,100%": { transform: "translateY(0) rotate(var(--rot,0deg))" },
          "50%": { transform: "translateY(-22px) rotate(var(--rot,0deg))" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        floatySlow: "floatySlow 8s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
