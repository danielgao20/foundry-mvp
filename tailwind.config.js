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
        'foundry': {
          'dark': '#0a0a0a',
          'darker': '#1a1a1a',
          'gray': '#2a2a2a',
          'light-gray': '#3a3a3a',
          'border': '#e5e5e5',
          'text': '#1a1a1a',
          'text-muted': '#6b7280',
          'accent': '#000000',
          'accent-hover': '#374151',
          'success': '#00cc66',
          'warning': '#ffaa00',
          'error': '#ff4444',
        },
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['11px', '16px'],
        'sm': ['12px', '18px'],
        'base': ['14px', '20px'],
        'lg': ['16px', '24px'],
        'xl': ['18px', '28px'],
        '2xl': ['20px', '32px'],
      },
    },
  },
  plugins: [],
}
