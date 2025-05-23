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
}

export default function ArticlesViewModal({
  title = "Quadrilaterals",
  grade = "Grade 3D",
  onWatchVideo,
  trigger,
  open,
  handleOpen,
}: VideoModalProps) {
  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      ={true}
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className=" flex flex-col items-center max-h-[90%] py-7 gap-0 !rounded-[18px]">
        <DialogTitle className="sr-only"></DialogTitle>
        {/* Custom close button positioned absolutely */}
        <div className="absolute top-1 -right-14 z-50">
          <DialogTrigger asChild>
            <button className="bg-white  text-black rounded-full p-2 shadow-lg transition-colors" onClick={handleOpen}>
              <X size={20} />
            </button>
          </DialogTrigger>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 text-center w-full mb-1">Quadrilaterals</h2>

        <div className="p-6 border rounded-lg overflow-auto">
          {/* Class info */}
          <div className="grid gap-4 mb-6 text-sm border-b pb-3">
            <div className="flex items-center justify-between max-w-[300px]">
              <span className="text-gray-600">Class:</span>
              <span className="ml-2 text-gray-900 text-start max-w-[100px] w-full font-[500]">Grade 5D</span>
            </div>
            <div className="flex items-center justify-between max-w-[300px]">
              <span className="text-gray-600 ">Subject:</span>
              <span className="ml-2 text-gray-900 text-start  max-w-[100px] w-full font-[500]">Mathematics</span>
            </div>
          </div>

          {/* Visual header */}
          {/* <div className="bg-yellow-50 rounded-lg p-4 mb-6">
                   <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
                     QUADRILATERALS
                   </h3>
                   <div className="flex justify-center items-center space-x-6">
                     <div className="w-12 h-12 bg-orange-400 transform rotate-45"></div>
                     <div 
                       className="w-16 h-12 bg-orange-400" 
                       style={{
                         clipPath: 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)'
                       }}
                     ></div>
                     <div className="w-16 h-12 bg-orange-400"></div>
                   </div>
                 </div> */}
          <div className="relative  rounded-lg p-4 mb-6 flex justify-center">
            <Image src="/images/quadraliterals.svg" alt="video" width={350} height={136} className="rounded-lg object-cover" />
          </div>

          {/* Introduction */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-2">Introduction</h4>
            <p className="text-gray-700 text-sm leading-relaxed">
              Linear motion is a type of motion in which an object moves in a straight line. It is one of the simplest types of
              motion and is often used to introduce basic concepts about how objects move.
            </p>
          </div>

          {/* Key Concepts */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Key Concepts</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  <strong>Distance:</strong> The total length of the path traveled by an object.
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  <strong>Displacement:</strong> The change in position of an object. It is a vector quantity that has both
                  magnitude and direction.
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  <strong>Speed:</strong> The rate at which an object moves. It is a scalar quantity.
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  <strong>Velocity:</strong> The rate at which an object changes its position. It is a vector quantity that has
                  both magnitude and direction.
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  <strong>Acceleration:</strong> The rate at which an object changes its velocity. It is a vector quantity that
                  has both magnitude and direction.
                </span>
              </li>
            </ul>
          </div>

          {/* Equations of Motion */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Equations of Motion</h4>
            <p className="text-sm text-gray-700 mb-3">
              The equations of motion are a set of equations that describe the relationship between the position, velocity,
              acceleration, and time of an object. These equations can be used to calculate the distance, displacement, speed,
              velocity, and acceleration of an object.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm font-mono">
              <div>
                <strong>Distance:</strong> d = vt
              </div>
              <div>
                <strong>Displacement:</strong> Δx = xf - xi
              </div>
              <div>
                <strong>Speed:</strong> v = d/t
              </div>
              <div>
                <strong>Velocity:</strong> v = Δx/t
              </div>
              <div>
                <strong>Acceleration:</strong> a = Δv/t
              </div>
            </div>
          </div>

          {/* Graphs of Motion */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Graphs of Motion</h4>
            <p className="text-sm text-gray-700 mb-2">
              Graphs can be used to visualize the motion of an object. The most common types of graphs are distance-time graphs
              and velocity-time graphs.
            </p>
            <div className="text-sm text-gray-700">
              <strong>Position-time graph:</strong> A graph that shows the distance of an object
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
