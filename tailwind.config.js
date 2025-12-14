/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        darkColor: '#222831',
        semiDark: '#31363F',
        semiLight: '#76ABAE',
        lightColor: '#3275db',
        bgWhite: '#EEEEEE'
      },

      fontFamily: {
        firaSans: '"Fira Sans", sans-serif',
        firaCode: '"Fira Code", monospace',
        robotoMono: '"Roboto Mono", monospace'
      },

      container: {
        center: true,
        padding: '16px'
      },
      animation: {
        ["infinite-slider"]: "infiniteSlider 20s linear infinite",
      },
      keyframes: {
        infiniteSlider: {
          "0%": { transform: "translateX(0)" },
          "100%": {
            transform: "translateX(calc(-250px * 5))",
          },
        },
      },    
    },
  },
  plugins: [],
}