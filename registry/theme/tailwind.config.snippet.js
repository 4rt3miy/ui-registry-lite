// Merge this into your Tailwind config to apply the green primary palette and Quicksand font.
const customTheme = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Quicksand'", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        primary: {
          DEFAULT: "#22c55e",
          foreground: "#052e16"
        }
      }
    }
  }
};

module.exports = customTheme;
