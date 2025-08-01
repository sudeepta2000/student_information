/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      noScrollbar: {
        "&::-webkit-scrollbar": {
          width: "0px",
          height: "8px", // Keep horizontal scrollbar height if needed
        },
        "-ms-overflow-style": "none",
        "scrollbar-width": "none",
      },
      colors: {
        primaryColor: "#235784",
        primaryFadedColor: "#96c2e3",
        primaryTextColor: "#202224",
        secondaryTextColor: "#B0B0B0",
        primaryBtnColor: "#20496c",
        primaryBtnHoverColor: "#15283c",
        skeletonLoaderColor: "#dfe5eb",
      },
    },
  },
  plugins: [],
};
