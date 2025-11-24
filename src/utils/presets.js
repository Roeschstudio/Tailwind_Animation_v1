export const animationPresets = {
  // Original 5 animations
  pulse: {
    name: "pulse",
    duration: "2s",
    timingFunction: "ease-in-out",
    iterationCount: "infinite",
    keyframes: {
      "0%": { transform: "scale(1)", opacity: "1" },
      "50%": { transform: "scale(1.1)", opacity: "0.8" },
      "100%": { transform: "scale(1)", opacity: "1" },
    },
  },
  shake: {
    name: "shake",
    duration: "0.5s",
    timingFunction: "ease-in-out",
    iterationCount: "infinite",
    keyframes: {
      "0%": { transform: "translateX(0)" },
      "25%": { transform: "translateX(-5px)" },
      "75%": { transform: "translateX(5px)" },
      "100%": { transform: "translateX(0)" },
    },
  },
  slideUp: {
    name: "slide-up",
    duration: "1s",
    timingFunction: "ease-out",
    iterationCount: "1",
    keyframes: {
      "0%": { transform: "translateY(100px)", opacity: "0" },
      "100%": { transform: "translateY(0)", opacity: "1" },
    },
  },
  fadeIn: {
    name: "fade-in",
    duration: "1s",
    timingFunction: "ease-in",
    iterationCount: "1",
    keyframes: {
      "0%": { opacity: "0" },
      "100%": { opacity: "1" },
    },
  },
  spin: {
    name: "spin",
    duration: "2s",
    timingFunction: "linear",
    iterationCount: "infinite",
    keyframes: {
      "0%": { transform: "rotate(0deg)" },
      "100%": { transform: "rotate(360deg)" },
    },
  },
  // 5 new animations
  bounce: {
    name: "bounce",
    duration: "1s",
    timingFunction: "ease-out",
    iterationCount: "infinite",
    keyframes: {
      "0%": { transform: "translateY(0)" },
      "25%": { transform: "translateY(-20px)" },
      "50%": { transform: "translateY(0)" },
      "75%": { transform: "translateY(-10px)" },
      "100%": { transform: "translateY(0)" },
    },
  },
  wobble: {
    name: "wobble",
    duration: "1s",
    timingFunction: "ease-in-out",
    iterationCount: "infinite",
    keyframes: {
      "0%": { transform: "translateX(0%) rotate(0deg)" },
      "15%": { transform: "translateX(-25px) rotate(-5deg)" },
      "30%": { transform: "translateX(20px) rotate(3deg)" },
      "45%": { transform: "translateX(-15px) rotate(-3deg)" },
      "60%": { transform: "translateX(10px) rotate(2deg)" },
      "75%": { transform: "translateX(-5px) rotate(-1deg)" },
      "100%": { transform: "translateX(0%) rotate(0deg)" },
    },
  },
  flip: {
    name: "flip",
    duration: "1.5s",
    timingFunction: "ease-in-out",
    iterationCount: "infinite",
    keyframes: {
      "0%": { transform: "rotateY(0deg)" },
      "50%": { transform: "rotateY(180deg)" },
      "100%": { transform: "rotateY(360deg)" },
    },
  },
  glow: {
    name: "glow",
    duration: "2s",
    timingFunction: "ease-in-out",
    iterationCount: "infinite",
    keyframes: {
      "0%": {
        boxShadow: "0 0 5px rgba(0, 217, 255, 0.3)",
        transform: "scale(1)",
      },
      "50%": {
        boxShadow: "0 0 30px rgba(0, 217, 255, 0.8)",
        transform: "scale(1.05)",
      },
      "100%": {
        boxShadow: "0 0 5px rgba(0, 217, 255, 0.3)",
        transform: "scale(1)",
      },
    },
  },
  slideIn: {
    name: "slide-in",
    duration: "1s",
    timingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    iterationCount: "1",
    keyframes: {
      "0%": { transform: "translateX(-100px)", opacity: "0" },
      "100%": { transform: "translateX(0)", opacity: "1" },
    },
  },
};

export const defaultAnimation = animationPresets.pulse;
