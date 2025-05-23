// VideoPreviewContent.tsx
import { Play } from "lucide-react";
import Image from "next/image";
import React from "react";

interface VideoPreviewContentProps {
  onWatchVideo?: () => void;
}

export const VideoPreviewContent: React.FC<VideoPreviewContentProps> = ({ onWatchVideo }) => {
  return (
    <div className="bg-white flex flex-col items-center justify-center rounded-lg p-6 w-full max-w-md mx-auto">
      <div className="text-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Watch Video</h2>
      </div>

      {/* Visual representation */}
      <div className="bg-yellow-50 rounded-lg p-6 mb-6 relative">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">QUADRILATERALS</h3>

        <div className="flex justify-center items-center space-x-4">
          {/* Diamond */}
          <div className="w-12 h-12 bg-orange-400 transform rotate-45"></div>

          {/* Triangle-like trapezoid */}
          <Image
            src="/images/video_elibrary.svg"
            alt="video"
            width={64}
            height={64}
            className="w-16 h-16 rounded-lg object-cover"
          />

          {/* Rectangle */}
          <div className="w-16 h-12 bg-orange-400"></div>
        </div>
      </div>

      {/* Subject info */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-500 mb-1">Mathematics</p>
        <h4 className="text-lg font-medium text-gray-900 mb-1">Quadrilaterals</h4>
        <p className="text-sm text-gray-500">Grade 5D</p>
      </div>

      {/* Watch button */}
      <button
        onClick={onWatchVideo}
        className="w-full bg-[#107FEF] rounded-full max-w-[254px]  text-white font-medium py-3 px-4  transition-colors duration-200 flex items-center justify-center space-x-2"
      >
        {/* <Play className="w-4 h-4" /> */}
        <span>Watch Video</span>
      </button>
    </div>
  );
};
