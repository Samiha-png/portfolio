/** @type {import('tailwindcss').Config} */
export default {
   darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#060608',
          900: '#0C0C0C', // Spec near-black
          850: '#111114',
          800: '#16161B',
          700: '#22222A',
        },
        ivory: {
          50: '#FFFFFF',
          100: '#FAF9F6', // Spec light service background
          200: '#F3F2EE',
          300: '#E7E5DF',
          900: '#18181B',
        },
        silver: {
          100: '#F8FAFC',
          200: '#E2E8F0',
          400: '#94A3B8',
          600: '#64748B',
        },
        blush: {
          300: '#FDA4AF',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E11D48',
        },
        icy: {
          300: '#BAE6FD',
          400: '#7DD3FC',
          500: '#38BDF8',
        }
      },
      fontFamily: {
        display: ['Kanit', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-pink': '0 0 50px -10px rgba(244, 63, 94, 0.35)',
        'glow-cyan': '0 0 50px -10px rgba(56, 189, 248, 0.25)',
        'glow-silver': '0 0 40px -10px rgba(226, 232, 240, 0.2)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
