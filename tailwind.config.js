/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 15%, 98%)',
        text: 'hsl(220, 20%, 15%)',
        error: 'hsl(0, 80%, 55%)',
        accent: 'hsl(150, 80%, 45%)',
        border: 'hsl(220, 15%, 88%)',
        primary: 'hsl(210, 100%, 50%)',
        success: 'hsl(150, 70%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        'ar-overlay': 'hsla(210, 100%, 50%, 0.85)',
        'text-muted': 'hsl(220, 10%, 50%)',
        'surface-alt': 'hsl(220, 15%, 95%)',
        'primary-hover': 'hsl(210, 100%, 45%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 20%, 20%, 0.08)',
        'ar-element': '0 2px 8px hsla(210, 100%, 50%, 0.4)',
        'card-hover': '0 8px 24px hsla(220, 20%, 20%, 0.12)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'pulse-arrow': 'pulse 1.5s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      }
    },
  },
  plugins: [],
}