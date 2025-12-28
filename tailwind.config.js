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


