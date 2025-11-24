import React, { useEffect, useRef } from "react";
import { generateTailwindClasses } from "../utils/animationUtils";

const AnimationPreview = ({ animation, isPlaying, progress }) => {
  const squareRef = useRef(null);
  const tailwindClasses = generateTailwindClasses(animation);

  useEffect(() => {
    if (squareRef.current && animation) {
      const element = squareRef.current;

      // Reset animation
      element.style.animation = "none";
      element.offsetHeight; // Trigger reflow

      if (isPlaying) {
        element.style.animation = `${animation.name} ${
          animation.duration || "2s"
        } ${animation.timingFunction || "ease"} ${
          animation.iterationCount || "1"
        }`;
      }
    }
  }, [animation, isPlaying]);

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700 h-96">
      <div className="flex flex-col items-center justify-center h-full">
        <h3 className="text-lg font-semibold text-cyan-400 mb-6">
          Animation Preview
        </h3>

        <div className="flex-1 flex items-center justify-center">
          <div
            ref={squareRef}
            className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg shadow-lg glow-cyan"
            style={{
              animationPlayState: isPlaying ? "running" : "paused",
            }}
          />
        </div>

        {/* Animation Info */}
        <div className="mt-6 text-center space-y-2">
          <div className="text-sm text-gray-400">
            <span className="font-medium">Name:</span>{" "}
            {animation?.name || "N/A"}
          </div>
          <div className="text-sm text-gray-400">
            <span className="font-medium">Duration:</span>{" "}
            {animation?.duration || "N/A"}
          </div>
          <div className="text-xs text-gray-500 font-mono bg-gray-900/50 p-2 rounded">
            {tailwindClasses || "No classes generated"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimationPreview;
