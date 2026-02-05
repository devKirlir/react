// tailwind.config.js
export default {
  content: ["./src/**/*.{tsx,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        pattern: `repeating-linear-gradient(
			-45deg,
			rgba(23, 118, 197, 0.24),
			rgba(28, 119, 194, 0.24) 1.5px,
			transparent 2px,
			transparent 6px
		  )`,
      },
    },
  },
  plugins: [],
};
