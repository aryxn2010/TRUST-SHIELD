export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",       // <--- ADD THIS LINE
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}