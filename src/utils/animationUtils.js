export const generateKeyframesCSS = (animation) => {
  if (!animation || !animation.keyframes) return "";

  const keyframeRules = Object.entries(animation.keyframes)
    .map(([percentage, styles]) => {
      const styleString = Object.entries(styles)
        .map(([property, value]) => `${property}: ${value};`)
        .join(" ");
      return `${percentage} { ${styleString} }`;
    })
    .join("\n    ");

  return `@keyframes ${animation.name} {
    ${keyframeRules}
  }`;
};

export const generateTailwindClasses = (animation) => {
  if (!animation) return "";

  const duration = animation.duration || "1s";
  const timingFunction = animation.timingFunction || "ease";
  const iterationCount = animation.iterationCount || "1";

  // Convert CSS values to Tailwind classes
  const durationClass =
    duration === "1s"
      ? "duration-1000"
      : duration === "2s"
      ? "duration-2000"
      : duration === "0.5s"
      ? "duration-500"
      : "duration-1000";

  const easingClass =
    timingFunction === "ease-in-out"
      ? "ease-in-out"
      : timingFunction === "ease-out"
      ? "ease-out"
      : timingFunction === "ease-in"
      ? "ease-in"
      : timingFunction === "linear"
      ? "ease-linear"
      : "ease";

  const iterationClass =
    iterationCount === "infinite" ? "animate-infinite" : "";

  return `animate-${animation.name} ${durationClass} ${easingClass} ${iterationClass}`.trim();
};

export const validateAnimationJSON = (jsonString) => {
  try {
    const animation = JSON.parse(jsonString);

    if (!animation.name || typeof animation.name !== "string") {
      throw new Error("Animation must have a valid name");
    }

    if (!animation.keyframes || typeof animation.keyframes !== "object") {
      throw new Error("Animation must have keyframes object");
    }

    // Validate keyframe percentages
    const percentages = Object.keys(animation.keyframes);
    for (const percentage of percentages) {
      if (!percentage.match(/^\d+%$/)) {
        throw new Error(`Invalid keyframe percentage: ${percentage}`);
      }
    }

    return { isValid: true, animation };
  } catch (error) {
    return { isValid: false, error: error.message };
  }
};
