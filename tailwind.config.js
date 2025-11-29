/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx,js,jsx}", "./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#f97316',
        success: '#10b981',
        neutral: {
          400: '#6b7280',
          900: '#1f2937'
        }
      }
    }
  },
  plugins: []
};
