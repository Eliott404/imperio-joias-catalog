import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F27EA5",
        secondary: "#532D16",
        gold: "#C9A961",
        goldDark: "#B8934D",
        neutralLight: "#FFFFFF",
        neutralDark: "#000000",
        grayMedium: "#808080",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        merriweather: ["Merriweather", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
