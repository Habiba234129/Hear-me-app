module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#468432',
        leaf: '#9AD872',
        sun: '#FFEF91',
        accent: '#FFA02E',
        card: '#FFFFFF',
        ink: '#1F3317',
        muted: '#5E6E52',
        line: '#E9DC86',
      },
    },
  },
  plugins: [],
};
