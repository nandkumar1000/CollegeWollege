export default {
  theme: {
    extend: {
      keyframes: {
        marqueeRight: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marqueeRight: "marqueeRight 15s linear infinite",
      },
    },
  },
};