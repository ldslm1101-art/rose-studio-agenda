/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Rose Studio Agenda (correcciones.txt)
        rose: {
          dusty: '#B97C88',     // Rosa empolvado
          burgundy: '#773849',  // Borgoña
          pale: '#F0E3E6',      // Rosa suave (corregido de #F5E7EA)
        },
        ivory: '#FAF7F2',       // Marfil (fondo principal)
        ink: '#30312D',         // Carbón (textos, corregido de #333333)
        inkLight: '#666666',
        border: '#E8DCE0',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'h1': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15' }],
        'h2': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
        'h3': ['clamp(1.125rem, 2vw, 1.375rem)', { lineHeight: '1.3' }],
        'body-lg': ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.6' }],
        'body': ['clamp(1rem, 1.2vw, 1.0625rem)', { lineHeight: '1.6' }],
        'body-sm': ['clamp(0.875rem, 1vw, 0.9375rem)', { lineHeight: '1.5' }],
        'caption': ['clamp(0.75rem, 0.9vw, 0.8125rem)', { lineHeight: '1.5' }],
      },
      spacing: {
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem',
      },
      borderRadius: {
        'sm': '0.375rem',
        'md': '0.75rem',
        'lg': '1.5rem',
        'xl': '2rem',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(51, 51, 51, 0.06)',
        'md': '0 8px 24px rgba(51, 51, 51, 0.08)',
        'lg': '0 16px 48px rgba(51, 51, 51, 0.1)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
