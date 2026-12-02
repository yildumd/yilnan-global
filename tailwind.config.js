/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        yilnan: {
          base:        '#0C0A09',
          surface:     '#141009',
          surface2:    '#1C150D',
          light:       '#F4EEE4',
          lightCard:   '#FFFFFF',
          lightBorder: 'rgba(0,0,0,0.07)',
          accent:      '#F2A516',
          accentHi:    '#FFC658',
          accentDark:  '#B3760F',
          accentOnLight:'#B57912',
          text:        '#F4EEE4',
          textMuted:   '#B9AE9E',
          textFaint:   '#857A6B',
          ink:         '#1A1613',
          inkMuted:    '#6b645e',
          line:        'rgba(244,238,228,0.12)',
          lineSoft:    'rgba(244,238,228,0.07)',
        },
        rawa: {
          orange:  '#FF5A1F',
          violet:  '#8A6EFF',
        },
      },
      keyframes: {
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(22px)' }, '100%': { opacity: 1, transform: 'none' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: {
        'fade-up': 'fade-up .9s cubic-bezier(.2,.7,.2,1) forwards',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 34s linear infinite',
      },
    },
  },
  plugins: [],
};