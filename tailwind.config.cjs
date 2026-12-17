module.exports = {
  content: ['./index.html', './App.tsx', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  darkMode: "class", // Enable class-based dark mode
  theme: {
    extend: {
      fontFamily: {
        display: ["Satoshi", "system-ui", "sans-serif"],
        sans: ["Satoshi", "system-ui", "sans-serif"],
        mono: ['"Geist-9ade84b088038665"', "Arial", "sans-serif"],
        hand: ['"Caveat"', "cursive"],
      },
      colors: {
        // Outer page canvas
        canvas: "#FFFFFF",
        "dark-canvas": "#0E0E0F",

        // Light theme (paper white + warm stone + crisp ink + warm orange accent)
        background: "#FFFFFF",
        card: "#FFFFFF",
        "card-hover": "#F2F1EF",
        border: "rgba(10, 10, 10, 0.12)",
        "border-subtle": "rgba(10, 10, 10, 0.07)",
        "input-bg": "#F2F1EF",
        "input-border": "rgba(10, 10, 10, 0.14)",
        "text-primary": "#0A0A0A",
        "text-secondary": "rgba(10, 10, 10, 0.62)",
        "text-placeholder": "rgba(10, 10, 10, 0.40)",

        "button-primary-bg": "#0A0A0A",
        "button-primary-text": "#FFFFFF",
        "button-primary-hover": "#262626",

        "button-secondary-bg": "#F2F1EF",
        "button-secondary-text": "#0A0A0A",
        "button-secondary-hover": "#E7E5E0",

        accent: "#FF6308",
        "accent-subtle": "rgba(255, 99, 8, 0.10)",
        "accent-green": "#FF6308",
        "accent-green-bg": "rgba(255, 99, 8, 0.10)",
        "status-live": "#0C8463",
        "accent-red": "#E11D48",

        // Dark theme
        "dark-background": "#0E0E0F",
        "dark-card": "#171719",
        "dark-card-hover": "#202023",
        "dark-border": "rgba(255, 255, 255, 0.12)",
        "dark-border-subtle": "rgba(255, 255, 255, 0.07)",
        "dark-input-bg": "#171719",
        "dark-input-border": "rgba(255, 255, 255, 0.14)",
        "dark-text-primary": "#F5F5F4",
        "dark-text-secondary": "rgba(245, 245, 244, 0.64)",
        "dark-text-placeholder": "rgba(245, 245, 244, 0.40)",

        "dark-button-primary-bg": "#F5F5F4",
        "dark-button-primary-text": "#0E0E0F",
        "dark-button-primary-hover": "#FFFFFF",

        "dark-button-secondary-bg": "#171719",
        "dark-button-secondary-text": "#F5F5F4",
        "dark-button-secondary-hover": "#232327",

        "dark-accent": "#FF7A2E",
        "dark-accent-subtle": "rgba(255, 122, 46, 0.14)",
        "dark-accent-green": "#FF7A2E",
        "dark-accent-green-bg": "rgba(255, 122, 46, 0.14)",
        "dark-status-live": "#34D399",
        "dark-accent-red": "#FB7185",
      },
      ringColor: (theme) => ({
        DEFAULT: theme("colors.accent"),
      }),
      animation: {
        "spin-slow": "spin-slow 30s linear infinite",
      },
      keyframes: {
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
};
