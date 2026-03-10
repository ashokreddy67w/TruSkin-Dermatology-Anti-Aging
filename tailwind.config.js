/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // TruSkin brand palette — clean medical with warm authority
        teal: {
          50:  '#f0fafa',
          100: '#d9f2f2',
          200: '#b0e3e3',
          300: '#7bcdcd',
          400: '#44b0b0',
          500: '#2a9494',
          600: '#1f7878',
          700: '#185f5f',
          800: '#134c4c',
          900: '#0e3d3d',
          950: '#072626',
        },
        sage: {
          50:  '#f5f8f5',
          100: '#e8f0e8',
          200: '#cddecf',
          300: '#a5c3a8',
          400: '#76a07b',
          500: '#537f59',
          600: '#3f6544',
          700: '#335138',
          800: '#2b422e',
          900: '#243727',
        },
        sand: {
          50:  '#fdfcf9',
          100: '#f7f4ed',
          200: '#ede6d4',
          300: '#ddd1b3',
          400: '#c9b889',
          500: '#b89e67',
          600: '#a08552',
          700: '#856c42',
          800: '#6c5737',
          900: '#58472e',
        },
        neutral: {
          50:  '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body:    ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-dm-mono)', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      animation: {
        'fade-up':       'fadeUp 0.6s ease forwards',
        'fade-in':       'fadeIn 0.5s ease forwards',
        'slide-right':   'slideRight 0.5s ease forwards',
        'scale-in':      'scaleIn 0.4s ease forwards',
        'pulse-soft':    'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.7' },
        },
      },
      boxShadow: {
        'clinical': '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.05)',
        'card':     '0 2px 8px rgba(0,0,0,0.05), 0 8px 32px rgba(0,0,0,0.06)',
        'elevated': '0 4px 12px rgba(0,0,0,0.07), 0 16px 48px rgba(0,0,0,0.08)',
        'teal':     '0 4px 20px rgba(42,148,148,0.25)',
      },
    },
  },
  plugins: [],
}
