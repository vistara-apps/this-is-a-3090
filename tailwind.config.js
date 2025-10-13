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
        textMuted: 'hsl(220, 10%, 50%)',
        error: 'hsl(0, 80%, 55%)',
        accent: 'hsl(150, 80%, 45%)',
        border: 'hsl(220, 15%, 88%)',
        primary: 'hsl(210, 100%, 50%)',
        primaryHover: 'hsl(210, 100%, 45%)',
        success: 'hsl(150, 70%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        surfaceAlt: 'hsl(220, 15%, 95%)',
        arOverlay: 'hsla(210, 100%, 50%, 0.85)',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 20%, 20%, 0.08)',
        'cardHover': '0 8px 24px hsla(220, 20%, 20%, 0.12)',
        'arElement': '0 2px 8px hsla(210, 100%, 50%, 0.4)',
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
        'pulse-slow': 'pulse 1.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}