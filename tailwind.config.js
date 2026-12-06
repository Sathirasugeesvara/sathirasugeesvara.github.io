/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0B0D12',
          panel: '#141820',
          raised: '#1C222C',
          border: '#303846',
        },
        ink: {
          DEFAULT: '#F1F5F9',
          muted: '#A8B3BF',
          faint: '#738090',
        },
        accent: {
          DEFAULT: '#35C7C1',
          dim: '#1E8F8A',
          bright: '#5FE1DB',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1440px',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(53, 199, 193, 0.35)',
      },
    },
  },
  plugins: [],
}
