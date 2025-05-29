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

export default function VideoViewModal({ title = "Quadrilaterals", grade = "Grade 3D", onWatchVideo, trigger, open, handleOpen, videoLink }: VideoModalProps) {
  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-h-[90%] max-w-[50%] flex flex-col items-center py-7 gap-0 !rounded-[18px]">
        <DialogTitle className="sr-only"></DialogTitle>
        {/* Custom close button positioned absolutely */}
        <div className="absolute top-1 -right-14 z-50">
          <DialogTrigger asChild>
            <button className="bg-white  text-black rounded-full p-2 shadow-lg transition-colors" onClick={handleOpen}>
              <X size={20} />
            </button>
          </DialogTrigger>
        </div>

        <div className="text-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Watch Video</h2>
        </div>

        {/* Visual representation */}

        <video src={videoLink?.url} controls></video>

        {/* Subject info */}
        <div className="text-center my-6">
          {/* <p className="text-sm text-gray-500 mb-1">Mathematics</p> */}
          <h4 className="text-[24px] font-[700] text-gray-900 mb-1">{videoLink?.title}</h4>
          {/* <p className="text-[16px] font-[500] text-black">Grade 5D</p> */}
        </div>

        {/* Watch button */}
        {/* <button
          onClick={onWatchVideo}
          className="w-full bg-[#107FEF] rounded-full max-w-[254px]  text-white font-medium h-[46px] px-4  transition-colors duration-200 flex items-center justify-center space-x-2"
        >
        
          <span>Watch Video</span>
        </button> */}
      </DialogContent>
    </Dialog>
  );
}
