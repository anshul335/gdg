import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gdg-blue': '#4285F4',
        'gdg-red': '#EA4335',
        'gdg-yellow': '#FBBC04',
        'gdg-green': '#34A853',
        'dark-bg': '#0f0f0f',
        'dark-card': '#1a1a2e',
        'dark-card-hover': '#16213e',
        'dark-border': '#2a2a4a',
        'dark-input': '#0a0a1a',
        'dark-text': '#e2e8f0',
        'dark-text-secondary': '#94a3b8',
      },
    },
  },
  plugins: [],
}
export default config
