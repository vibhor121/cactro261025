import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0a192f',
        secondary: '#112240',
        accent: '#64ffda',
        textPrimary: '#ccd6f6',
        textSecondary: '#8892b0',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 10px #64ffda, 0 0 20px #64ffda, 0 0 30px #64ffda' },
          'to': { boxShadow: '0 0 20px #64ffda, 0 0 30px #64ffda, 0 0 40px #64ffda' },
        },
      },
    },
  },
  plugins: [],
}
export default config

