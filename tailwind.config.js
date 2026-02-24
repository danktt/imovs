import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        dark: {
          colors: {
            background: "#05070a",
            content1: "#0f1218",
            primary: {
              DEFAULT: "#0ea5e9", // sky-500
              foreground: "#ffffff",
            },
            success: {
              DEFAULT: "#34d399", // emerald-400
              foreground: "#000000",
            },
          },
        },
      },
    }),
  ],
};
