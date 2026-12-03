/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#03040a',
          900: '#060a18',
          800: '#0a1024',
          700: '#101a3a',
          600: '#1a2750',
        },
        neon: {
          cyan: '#22d3ee',
          blue: '#38bdf8',
          purple: '#a78bfa',
          pink: '#f472b6',
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(34, 211, 238, 0.35)',
        'glow-blue': '0 0 24px rgba(56, 189, 248, 0.35)',
        'glow-purple': '0 0 24px rgba(167, 139, 250, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'drift': {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'scan': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        'orbit': {
          '0%': { transform: 'rotateZ(0deg)' },
          '100%': { transform: 'rotateZ(360deg)' },
        },
        'spin-rev': {
          '0%': { transform: 'rotateZ(360deg)' },
          '100%': { transform: 'rotateZ(0deg)' },
        },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'icon-pop': {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
          '40%': { transform: 'scale(1.25) rotate(-6deg)' },
          '70%': { transform: 'scale(1.1) rotate(4deg)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(-10deg)' },
          '40%': { transform: 'rotate(9deg)' },
          '60%': { transform: 'rotate(-7deg)' },
          '80%': { transform: 'rotate(6deg)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '35%': { transform: 'translateY(-8px)' },
          '55%': { transform: 'translateY(-2px)' },
        },
        'ring-pulse': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'glow-breathe': {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.15)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        drift: 'drift 7s ease-in-out infinite',
        scan: 'scan 2.4s linear infinite',
        orbit: 'orbit 16s linear infinite',
        'orbit-slow': 'orbit 30s linear infinite',
        'spin-rev': 'spin-rev 22s linear infinite',
        'float-soft': 'float-soft 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
