/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        paper: "#F3F4F0",
        ink: "#24241F",
        mute: "#8B887F",
        rose: {
          DEFAULT: "#D6362E",
          soft: "#F4C9C6",
          dim: "#A32821",
        },
        sage: {
          DEFAULT: "#1F9D5C",
          soft: "#BFE6D2",
          dim: "#166F41",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
