import React, { useEffect, useState } from "react";
import AnimationPreview from "./components/AnimationPreview";
import CodeEditor from "./components/CodeEditor";
import Gallery from "./components/Gallery";
import PresetButtons from "./components/PresetButtons";
import Timeline from "./components/Timeline";
import {
  generateKeyframesCSS,
  validateAnimationJSON,
} from "./utils/animationUtils";
import { animationPresets, defaultAnimation } from "./utils/presets";

function App() {
  const [currentAnimation, setCurrentAnimation] = useState(defaultAnimation);
  const [jsonCode, setJsonCode] = useState(
    JSON.stringify(defaultAnimation, null, 2)
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [savedAnimations, setSavedAnimations] = useState([]);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [error, setError] = useState("");

  // Generate CSS for current animation
  useEffect(() => {
    const styleElement = document.getElementById("dynamic-keyframes");
    if (styleElement) {
      styleElement.remove();
    }

    const newStyle = document.createElement("style");
    newStyle.id = "dynamic-keyframes";
    newStyle.textContent = generateKeyframesCSS(currentAnimation);
    document.head.appendChild(newStyle);
  }, [currentAnimation]);

  const handleCodeChange = (value) => {
    setJsonCode(value);
    const validation = validateAnimationJSON(value);

    if (validation.isValid) {
      setCurrentAnimation(validation.animation);
      setError("");
    } else {
      setError(validation.error);
    }
  };

  const handlePresetSelect = (presetKey) => {
    const preset = animationPresets[presetKey];
    setCurrentAnimation(preset);
    setJsonCode(JSON.stringify(preset, null, 2));
    setError("");
    setIsPlaying(true);
  };

  const handleSaveAnimation = () => {
    if (currentAnimation && !error) {
      const newAnimation = { ...currentAnimation, id: Date.now() };
      setSavedAnimations((prev) => [...prev, newAnimation]);
    }
  };

  const handleLoadAnimation = (animation) => {
    setCurrentAnimation(animation);
    setJsonCode(JSON.stringify(animation, null, 2));
    setError("");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white grid-background">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-cyan-400">
            TailwindMotion Lab
          </h1>
          <p className="text-gray-400 mt-1">Interactive Animation Sandbox</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 flex-1">
        <div className="grid grid-cols-12 gap-6 h-full">
          {/* Left Panel - Code Editor */}
          <div className="col-span-5 space-y-4">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-cyan-400">
                  Animation Config
                </h2>
                <button
                  onClick={handleSaveAnimation}
                  disabled={!!error}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors glow-cyan"
                >
                  Save
                </button>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded-lg text-red-300">
                  {error}
                </div>
              )}

              <CodeEditor
                value={jsonCode}
                onChange={handleCodeChange}
                language="json"
              />
            </div>

            <PresetButtons onPresetSelect={handlePresetSelect} />
          </div>

          {/* Center Panel - Animation Preview */}
          <div className="col-span-4 space-y-4">
            <AnimationPreview
              animation={currentAnimation}
              isPlaying={isPlaying}
              progress={timelineProgress}
            />

            <Timeline
              isPlaying={isPlaying}
              onPlayPause={setIsPlaying}
              progress={timelineProgress}
              onProgressChange={setTimelineProgress}
              duration={currentAnimation?.duration || "2s"}
            />
          </div>

          {/* Right Panel - Gallery */}
          <div className="col-span-3">
            <Gallery
              isOpen={isGalleryOpen}
              onToggle={setIsGalleryOpen}
              animations={savedAnimations}
              onLoadAnimation={handleLoadAnimation}
              onDeleteAnimation={(id) =>
                setSavedAnimations((prev) =>
                  prev.filter((anim) => anim.id !== id)
                )
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
