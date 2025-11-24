import React from "react";

const Gallery = ({
  isOpen,
  onToggle,
  animations,
  onLoadAnimation,
  onDeleteAnimation,
}) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-cyan-400">Gallery</h3>
        <button
          onClick={onToggle}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          {isOpen ? "👁️" : "👁️‍🗨️"}
        </button>
      </div>

      {/* Content */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isOpen ? "opacity-100" : "opacity-50"
        }`}
      >
        {isOpen ? (
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            {animations.length === 0 ? (
              <div className="text-center text-gray-400 py-8">
                <div className="text-4xl mb-2">📁</div>
                <p>No saved animations</p>
                <p className="text-sm">Save animations to see them here</p>
              </div>
            ) : (
              animations.map((animation) => (
                <div
                  key={animation.id}
                  className="bg-gray-700/50 rounded-lg p-3 border border-gray-600 hover:border-cyan-400 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-cyan-300 group-hover:text-cyan-400">
                      {animation.name}
                    </h4>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => onLoadAnimation(animation)}
                        className="p-1 text-xs bg-cyan-600 hover:bg-cyan-700 rounded transition-colors"
                        title="Load"
                      >
                        📂
                      </button>
                      <button
                        onClick={() => onDeleteAnimation(animation.id)}
                        className="p-1 text-xs bg-red-600 hover:bg-red-700 rounded transition-colors"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-gray-400 space-y-1">
                    <div>Duration: {animation.duration}</div>
                    <div>Timing: {animation.timingFunction}</div>
                    <div>Iterations: {animation.iterationCount}</div>
                  </div>

                  {/* Mini Preview */}
                  <div className="mt-2 flex justify-center">
                    <div
                      className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-500 rounded"
                      style={{
                        animation: `${animation.name} ${animation.duration} ${animation.timingFunction} infinite`,
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="p-4">
            <div className="text-center text-gray-500">
              <div className="text-2xl mb-2">👁️‍🗨️</div>
              <p className="text-sm">Click to expand gallery</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
