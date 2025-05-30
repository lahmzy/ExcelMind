"use client";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Play, X } from "lucide-react";
import Image from "next/image";
import React from "react";

interface VideoModalProps {
  title?: string;
  grade?: string;
  onWatchVideo?: () => void;
  trigger?: React.ReactNode;
  handleOpen: any;
  open: boolean;
  videoLink: any;
}

export default function VideoViewModal({
  title = "Quadrilaterals",
  grade = "Grade 3D",
  onWatchVideo,
  trigger,
  open,
  handleOpen,
  videoLink,
}: VideoModalProps) {
  const getMediaType = (url: string): "video" | "image" | "audio" => {
    if (!url) return "video"; // fallback

    const extension = url.split(".").pop()?.toLowerCase() || "";

    // Video extensions
    const videoExtensions = ["mp4", "avi", "webm", "mov", "wmv", "flv", "3gp", "ogv"];
    // Image extensions
    const imageExtensions = ["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp", "tiff", "tif"];
    // Audio extensions
    const audioExtensions = ["mp3", "wav", "ogg", "aac", "flac", "m4a", "wma"];

    if (videoExtensions.includes(extension)) return "video";
    if (imageExtensions.includes(extension)) return "image";
    if (audioExtensions.includes(extension)) return "audio";

    return "video"; // fallback
  };

  // Helper function to get appropriate title based on media type
  const getMediaTitle = (mediaType: "video" | "image" | "audio"): string => {
    switch (mediaType) {
      case "video":
        return "Watch Video";
      case "image":
        return "View Image";
      case "audio":
        return "Play Audio";
      default:
        return "View Media";
    }
  };
  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-h-[90%] max-w-[50%] flex flex-col items-center py-7 gap-0 !rounded-[18px]">
        <DialogTitle className="sr-only"></DialogTitle>
        {/* Custom close button positioned absolutely */}
        <div className="absolute top-1 -right-14 z-50">
          <DialogTrigger asChild>
            <button className="bg-white text-black rounded-full p-2 shadow-lg transition-colors" onClick={handleOpen}>
              <X size={20} />
            </button>
          </DialogTrigger>
        </div>

        {(() => {
          const mediaType = getMediaType(videoLink?.url || "");
          const mediaTitle = getMediaTitle(mediaType);

          return (
            <>
              <div className="text-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">{mediaTitle}</h2>
              </div>

              {/* Media content based on type */}
              <div className="w-full max-w-full flex justify-center">
                {mediaType === "video" && (
                  <video src={videoLink?.url} controls className="max-w-full max-h-[60vh] rounded-lg" preload="metadata">
                    Your browser does not support the video tag.
                  </video>
                )}

                {mediaType === "image" && (
                  <img
                    src={videoLink?.url}
                    alt={videoLink?.title || "Media content"}
                    className="max-w-full max-h-[60vh] object-contain rounded-lg"
                    // onError={(e) => {
                    //   console.error("Image failed to load:", videoLink?.url);
                    //   e.currentTarget.src = "/placeholder-image.png"; // Add a placeholder if needed
                    // }}
                  />
                )}

                {mediaType === "audio" && (
                  <div className="w-full max-w-md">
                    <audio src={videoLink?.url} controls className="w-full" preload="metadata">
                      Your browser does not support the audio tag.
                    </audio>
                    {/* Optional: Add a visual representation for audio */}
                    <div className="mt-4 p-4 bg-gray-100 rounded-lg text-center">
                      <svg className="w-16 h-16 mx-auto mb-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM15.657 6.343a1 1 0 011.414 0A9.972 9.972 0 0119 12a9.972 9.972 0 01-1.929 5.657 1 1 0 11-1.414-1.414A7.971 7.971 0 0017 12a7.971 7.971 0 00-1.343-4.243 1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 12a5.983 5.983 0 01-.757 2.829 1 1 0 11-1.415-1.414A3.987 3.987 0 0013 12a3.987 3.987 0 00-.172-1.415 1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <p className="text-sm text-gray-600">Audio File</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Media info */}
              <div className="text-center my-6">
                <h4 className="text-[24px] font-[700] text-gray-900 mb-1">{videoLink?.title}</h4>
              </div>
            </>
          );
        })()}
      </DialogContent>
    </Dialog>
  );
}
