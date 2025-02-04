"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "./ui/button";

const BackButton = () => {
  const router = useRouter();
  return (
    <Button
      onClick={() => router.back()}
      className="h-auto p-2 lg:p-3 rounded-[100px] bg-accent-orange-200 flex justify-center items-center"
    >
      <ArrowLeft />
      <span className="font-medium text-xs lg:text-sm text-white text-center">BACK</span>
    </Button>
  );
};

export default BackButton;
