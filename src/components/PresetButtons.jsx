import React from "react";

const PresetButtons = ({ onPresetSelect }) => {
  const presets = [
    { key: "pulse", label: "Pulse", icon: "💓" },
    { key: "shake", label: "Shake", icon: "🔄" },
    { key: "slideUp", label: "Slide Up", icon: "⬆️" },
    { key: "fadeIn", label: "Fade In", icon: "✨" },
    { key: "spin", label: "Spin", icon: "🌀" },
    { key: "bounce", label: "Bounce", icon: "⚡" },
    { key: "wobble", label: "Wobble", icon: "🌊" },
    { key: "flip", label: "Flip", icon: "🔄" },
    { key: "glow", label: "Glow", icon: "💫" },
    { key: "slideIn", label: "Slide In", icon: "➡️" },
  ];

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 border border-gray-700">
      <h3 className="text-lg font-semibold text-cyan-400 mb-4">
        Animation Presets
      </h3>

      <div className="grid grid-cols-1 gap-2">
        {presets.map((preset) => (
          <button
            key={preset.key}
            onClick={() => onPresetSelect(preset.key)}
            className="flex items-center space-x-3 w-full p-3 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition-all duration-200 text-left group glow-cyan"
          >
            <span className="text-xl">{preset.icon}</span>
            <span className="font-medium group-hover:text-cyan-400 transition-colors">
              {preset.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PresetButtons;
