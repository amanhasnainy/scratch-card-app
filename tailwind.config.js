/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        shine: {
          "0%": { transform: "translateX(-100%) rotate(10deg)", opacity: 0 },
          "10%": { opacity: 0.25 },
          "50%": { transform: "translateX(100%) rotate(10deg)", opacity: 0.12 },
          "100%": { transform: "translateX(200%) rotate(10deg)", opacity: 0 },
        },
        hand: {
          "0%": { transform: "translateY(0) rotate(0)", opacity: 1 },
          "50%": { transform: "translateY(-6px) rotate(-6deg)" },
          "100%": { transform: "translateY(0) rotate(0)", opacity: 1 },
        },
        confetti: {
          "0%": {
            transform: "translateY(-20px) rotate(0) scale(1)",
            opacity: 1,
          },
          "100%": {
            transform: "translateY(220px) rotate(720deg) scale(0.9)",
            opacity: 0,
          },
        },
        pop: {
          "0%": { transform: "scale(0.96)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
      },
      animation: {
        shine: "shine 2.2s ease-in-out infinite",
        hand: "hand 1.4s infinite",
        confetti: "confetti 1.5s ease-in-out forwards",
        pop: "pop 180ms ease-out",
      },
    },
  },
  plugins: [],
};
