/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E', // Teal
          dark: '#0B5C55',
          light: '#14B8A6',
        },
        secondary: {
          DEFAULT: '#2563EB', // Blue
          dark: '#1D4ED8',
          light: '#3B82F6',
        },
        background: '#FFFFFF',
        surface: '#F8FAFC',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      // 8px spacing system
      spacing: {
        1: '8px',
        2: '16px',
        3: '24px',
        4: '32px',
        5: '40px',
        6: '48px',
        7: '56px',
        8: '64px',
        9: '72px',
        10: '80px',
        12: '96px',
        16: '128px',
      },
      borderRadius: {
        DEFAULT: '16px',
        sm: '8px',
        lg: '24px',
        xl: '32px',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(15, 23, 42, 0.06)',
        'soft-lg': '0 12px 40px rgba(15, 23, 42, 0.10)',
        'soft-hover': '0 16px 48px rgba(15, 118, 110, 0.15)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0F766E 0%, #2563EB 100%)',
      },
    },
  },
  plugins: [],
};
