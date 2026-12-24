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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: '#D83875',
        'primary-bright': '#E94884',
        'primary-dark': '#A7245B',
        'primary-deep': '#761645',
        'primary-light': '#F8B8C9',
        'primary-soft': '#FCE6EA',
        secondary: '#A7245B',
        'background-light': '#FDF8FA',
        'background-dark': '#1F0C16',
        'text-main': '#2E1422',
        'text-muted': '#6E4B5A',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Arial', 'Helvetica', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
  // Quan trọng: Đảm bảo Tailwind không xung đột với Material UI
  corePlugins: {
    // Giữ nguyên tất cả core plugins
  },
  // Tắt preflight nếu cần, nhưng thường không cần vì Material UI có CssBaseline
  // important: true, // Có thể bật nếu cần Tailwind override Material UI
}


