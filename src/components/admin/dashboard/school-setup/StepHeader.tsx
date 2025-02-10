"use client";

import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";
import { useRouter } from "next/navigation";
import React from "react";

interface StepHeaderProps {
  formId?: string;
  isSubmitting?: boolean;
  name?: string;
  submitText?: string;
  customLink?: string;
  loading?: boolean;
  stepHeaderTitle?: string
}

const StepHeader: React.FC<StepHeaderProps> = ({ formId, isSubmitting = false, name, submitText, customLink,stepHeaderTitle }) => {
  const router = useRouter();

  return (
    <div className="flex justify-between px-2">
      <div className="flex-center gap-5">
        <button
          onClick={() => (customLink ? router.push(customLink) : router.back())}
          type="button"
          className="bg-white rounded-[50%] h-10 lg:h-12 w-10 lg:w-12 flex-center border border-gray-200"
        >
          <ArrowLeftIcon className="w-4 lg:w-6" />
        </button>

        {name && <span className="hidden lg:block font-semibold">{name}</span>}
      </div>

      <div className="flex gap-3 lg:gap-6 items-center font-medium">
        <button type="button" className="bg-white text-custom-blue px-5 py-2 rounded-md border border-gray-200">
          Cancel
        </button>

        {/* Submit Button */}
        <button
          type="submit"
          form={formId}
          className="bg-custom-blue text-white px-3 lg:px-5 py-2 rounded-md"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : submitText ? submitText : "Save and go to next step"}
        </button>
      </div>
    </div>
  );
};

export default StepHeader;
