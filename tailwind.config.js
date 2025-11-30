/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Modern + Tech + Creative Palette
        vb: {
          primary: '#0052FF', // Electric Blue
          purple: '#6C4DFF',  // Tech Purple
          mint: '#00F0FF',    // Neon Mint
          magenta: '#FF0080', // Magenta Glow
          charcoal: '#0A0A0A', // Charcoal Black
          white: '#F8F9FA',   // Soft White
          gray: '#1F2937',    // Cool Gray
          light: '#E2E8F0',   // Light Gray (Slate-200)
        },
        // Mapping to existing utility classes if needed, or defining new ones
        primary: {
          50: '#E5F0FF',
          100: '#CCE0FF',
          200: '#99C2FF',
          300: '#66A3FF',
          400: '#3385FF',
          500: '#0052FF', // Main Primary
          600: '#0042CC',
          700: '#003199',
          800: '#002166',
          900: '#001033',
        },
        accent: {
          50: '#E0F7FA',
          100: '#B2EBF2',
          200: '#80DEEA',
          300: '#4DD0E1',
          400: '#26C6DA',
          500: '#00BCD4', // Cyan/Teal accent
          600: '#00ACC1',
          700: '#0097A7',
          800: '#00838F',
          900: '#006064',
        },
        gray: {
          900: '#0A0A0A', // Charcoal Black
          800: '#1F2937', // Cool Gray
          // ... keep default tailwind grays for others or override if needed
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
};