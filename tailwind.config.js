/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        medical: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        tealcare: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
        },
        vital: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          500: '#10B981',
          600: '#059669',
        },
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(15, 23, 42, 0.08)',
        card: '0 4px 24px -4px rgba(2, 132, 199, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)',
        mac: '0 14px 44px -14px rgba(15, 23, 42, 0.12), 0 1px 2px rgba(15, 23, 42, 0.05)',
        tv: '0 25px 70px -15px rgba(15, 23, 42, 0.25)',
      },
    },
  },
  plugins: [],
};
