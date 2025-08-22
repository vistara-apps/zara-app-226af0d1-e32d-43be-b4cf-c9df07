module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      colors: {
        'primary': {
          DEFAULT: '#1a73e8',
          '50': '#f0f7ff',
          '100': '#e0eefe',
          '200': '#bae0fd',
          '300': '#7cc6fb',
          '400': '#36a9f7',
          '500': '#1a73e8',
          '600': '#0d59d6',
          '700': '#0d47b3',
          '800': '#123b8f',
          '900': '#143272',
          '950': '#0f1d46',
        },
        'secondary': {
          DEFAULT: '#34a853',
          '50': '#f0fdf4',
          '100': '#dcfce7',
          '200': '#bbf7d0',
          '300': '#86efac',
          '400': '#4ade80',
          '500': '#34a853',
          '600': '#16a34a',
          '700': '#15803d',
          '800': '#166534',
          '900': '#14532d',
          '950': '#052e16',
        },
        'background': {
          light: '#f5f5f5',
          DEFAULT: '#f5f5f5',
          dark: '#121212',
        },
        'surface': {
          light: '#ffffff',
          DEFAULT: '#ffffff',
          dark: '#1e1e1e',
        },
        'text': {
          light: '#1f2937', // gray-800
          DEFAULT: '#1f2937',
          dark: '#f3f4f6', // gray-100
        }
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.3s ease-out forwards',
        'slide-in-right': 'slideInRight 0.3s ease-out forwards',
      },
    },
  },
  plugins: [],
}
