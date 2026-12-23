/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0B0D12',
          sidebar: '#11151D',
          card: '#151923',
          text: '#F8FAFC',
          muted: '#A1A1AA',
          accent: '#8B5CF6',
          border: '#272D3A',
        },
        light: {
          bg: '#F7F8FC',
          card: '#FFFFFF',
          text: '#171923',
          accent: '#7C3AED',
        },
      },
    },
  },
  plugins: [],
};
