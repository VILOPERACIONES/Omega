import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#3C5840",
        secondary: "#0A0A0A"
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      screens: {
        'ssm' : '400px', // 400px
        'sm': '640px', // 640px
        'md': '768px', // 768px
        'lg': '1024px', // 1024px
        'xl': '1280px', // 1280px
        '1xl': '1440px', // 1440px
        '2xl': '1536px', // 1536px
        
      },
      
    },
  },
  plugins: [],
} satisfies Config;
