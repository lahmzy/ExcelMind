"use client";

import React, { useState } from "react";
import Image from "next/image";
import CloseIcon from "@/components/icons/CloseIcon";

export default function Banner() {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="mt-7 rounded-lg h-fit lg:h-[115px] flex-btw items-start bg-gradient-to-r from-[#094989] to-[#107FEF] p-4 px-2 lg:px-8 shadow-sm">
      <div className="flex items-center gap-2 lg:gap-10">
        <Image
          src="/icons/child-learning.svg"
          alt="Banner Icon"
          width={112}
          height={84}
          className="rounded-full h-auto"
        />

        <div>
          <h2 className="text-sm lg:text-lg font-semibold text-white pb-1">
            Your All-In-One School Management Platform
          </h2>

          <p className="text-xs lg:text-sm text-white opacity-80">
            ExcelMind helps set up your school to start creating impactful
            learning experiences.
          </p>
        </div>
      </div>

      <button
        onClick={handleClose}
        className="text-white pt-3 focus:outline-none"
      >
        <CloseIcon className="w-7 h-7" />
      </button>
    </div>
  );
}
