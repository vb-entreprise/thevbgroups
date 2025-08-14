/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        // VB Groups Official Color Palette
        vb: {
          'primary': '#1E4BF2',    // Strong, energetic blue
          'sky': '#A9C9FF',        // Background gradients & overlays
          'white': '#FFFFFF',      // Clean background & text contrast
          'slate': '#2E2E2E',      // Sharp contrast text
          'light': '#EDEDED',      // Soft accents and background
          'peach': '#F9D5BB',      // Skin tones
          'black': '#000000',      // Logo and icon depth/shadows
        },
        // Primary colors based on Gunmetal Gray and Electric Blue
        primary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#2B2B2B', // Gunmetal Gray
          900: '#1a1a1a',
        },
        // Accent colors based on Electric Blue and Crimson Red
        accent: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0977FF', // Electric Blue
          600: '#0369a1',
          700: '#0c4a6e',
          800: '#E63946', // Crimson Red
          900: '#dc2626',
        },
        // Brand colors for consistency
        brand: {
          'ice-white': '#F5F5F5',
          'jet-black': '#000000',
          'gunmetal': '#2B2B2B',
          'electric-blue': '#0977FF',
          'crimson': '#E63946',
          'steel-silver': '#CCCCCC',
        },
        // Success colors (keeping green theme)
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Updated gray scale
        gray: {
          50: '#F5F5F5', // Ice White
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#CCCCCC', // Steel Silver
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#2B2B2B', // Gunmetal Gray
          900: '#000000', // Jet Black
        }
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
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
      },
    },
  },
  plugins: [],
};