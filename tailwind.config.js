/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* Carballo brand tokens */
        gold: {
          DEFAULT: "hsl(35, 44%, 45%)",
          hover: "hsl(34, 44%, 36%)",
          light: "hsl(38, 45%, 59%)",
        },
        forest: {
          DEFAULT: "hsl(157, 30%, 8%)",
          mid: "hsl(157, 25%, 12%)",
          light: "hsl(157, 20%, 18%)",
        },
        cream: {
          DEFAULT: "hsl(38, 59%, 92%)",
          text: "hsl(33, 30%, 87%)",
        },
        stone: {
          DEFAULT: "hsl(33, 22%, 89%)",
          border: "hsl(33, 25%, 87%)",
          sand: "hsl(35, 20%, 87%)",
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: "0",
        md: "0",
        sm: "0",
        DEFAULT: "0",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      typography: {
        DEFAULT: {
          css: {
            fontFamily: 'Inter, system-ui, sans-serif',
            h1: { fontFamily: 'Cormorant Garamond, Georgia, serif' },
            h2: { fontFamily: 'Cormorant Garamond, Georgia, serif' },
            h3: { fontFamily: 'Cormorant Garamond, Georgia, serif' },
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
