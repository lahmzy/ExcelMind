"use client";

import { Button } from "@/components/ui/button";
import useAdminAuthStore from "@/store/admin-auth-store";
import { ArrowLeft } from "lucide-react";
import React from "react";

const StepControlButton = () => {
  const {
    data: { step },
    updateStep,
  } = useAdminAuthStore();
  if (step === 0) return null;
  return (
    <Button
      onClick={() => updateStep(step - 1)}
      className="h-auto p-2 lg:p-3 rounded-[100px] bg-accent-orange-200 flex justify-center items-center"
    >
      <ArrowLeft />
      <span className="font-medium text-xs lg:text-sm text-white text-center">BACK</span>
    </Button>
  );
};

export default StepControlButton;
