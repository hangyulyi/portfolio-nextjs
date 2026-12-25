import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        
        'off-white': 'rgb(var(--color-off-white) / <alpha-value>)',
        'primary': 'rgb(var(--color-primary) / <alpha-value>)',
        'accent': 'rgb(var(--color-accent) / <alpha-value>)',
        'ink': 'rgb(var(--color-ink) / <alpha-value>)',
        'surface-dark': 'rgb(var(--color-surface-dark) / <alpha-value>)',
      },
      boxShadow: {
        bold_r: "10px 10px",
        bold_r_xs: "3px 3px",
        bold_r_sm: "5px 5px",
        bold_r_md: "7px 7px",
        bold_l: "-10px 10px",
        zero: "0px 0px",
      },
      keyframes: {
        floating: {
          '0%, 100%': { transform: 'translate(0, 0px)' },
          '50%': { transform: 'translate(0, 15px)' },
        }
      },
      animation: {
        floating: 'floating 3s ease-in-out infinite' 
      },
      fontFamily: {
        cutepixel: ['CutePixel', 'sans-serif'],
        neodgm: ['neodgm', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
export default config;
