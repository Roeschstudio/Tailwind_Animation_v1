import React, { useEffect, useRef, useState } from "react";

const Timeline = ({
  isPlaying,
  onPlayPause,
  progress,
  onProgressChange,
  duration,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const timelineRef = useRef(null);
  const animationRef = useRef(null);

  // Convert duration string to milliseconds
  const getDurationMs = (durationStr) => {
    const match = durationStr.match(/^(\d*\.?\d+)(s|ms)$/);
    if (!match) return 2000;
    const value = parseFloat(match[1]);
    const unit = match[2];
    return unit === "s" ? value * 1000 : value;
  };

  const durationMs = getDurationMs(duration);

  // Auto-update progress when playing
  useEffect(() => {
    if (isPlaying && !isDragging) {
      const startTime = Date.now() - progress * durationMs;

      const updateProgress = () => {
        const elapsed = Date.now() - startTime;
        const newProgress = (elapsed % durationMs) / durationMs;
        onProgressChange(newProgress);

        if (isPlaying) {
          animationRef.current = requestAnimationFrame(updateProgress);
        }
      };

      animationRef.current = requestAnimationFrame(updateProgress);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, isDragging, durationMs, progress, onProgressChange]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateProgress(e);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      updateProgress(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updateProgress = (e) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const newProgress = Math.max(0, Math.min(1, x / rect.width));
      onProgressChange(newProgress);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-cyan-400">Timeline</h3>
        <div className="text-sm text-gray-400">
          {(progress * 100).toFixed(1)}% • {duration}
        </div>
      </div>

      {/* Timeline Scrubber */}
      <div
        ref={timelineRef}
        className="relative h-8 bg-gray-700 rounded-lg cursor-pointer mb-4 overflow-hidden"
        onMouseDown={handleMouseDown}
      >
        {/* Progress Bar */}
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-100"
          style={{ width: `${progress * 100}%` }}
        />

        {/* Scrubber Handle */}
        <div
          className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-cyan-400 glow-cyan"
          style={{ left: `calc(${progress * 100}% - 8px)` }}
        />

        {/* Time Markers */}
        <div className="absolute inset-0 flex items-center justify-between px-2 text-xs text-gray-400 pointer-events-none">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={() => onProgressChange(0)}
          className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors glow-cyan"
          title="Reset"
        >
          ⏮️
        </button>

        <button
          onClick={() => onPlayPause(!isPlaying)}
          className="p-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors glow-cyan text-lg"
        >
          {isPlaying ? "⏸️" : "▶️"}
        </button>

        <button
          onClick={() => onProgressChange(1)}
          className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors glow-cyan"
          title="End"
        >
          ⏭️
        </button>
      </div>
    </div>
  );
};

export default Timeline;
