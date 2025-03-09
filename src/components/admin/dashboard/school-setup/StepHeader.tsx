"use client";

import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogOverlay,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import useSchoolSetupStore from "@/store/school-setup-store";
import { useRouter } from "next/navigation";
import React from "react";

interface StepHeaderProps {
  formId?: string;
  isSubmitting?: boolean;
  name?: string;
  submitText?: string;
  customLink?: string;
  loading?: boolean;
  stepHeaderTitle?: string;
}

const StepHeader: React.FC<StepHeaderProps> = ({ formId, isSubmitting = false, loading, name, submitText, customLink }) => {
  const router = useRouter();
  const { goToStep } = useSchoolSetupStore();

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
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button type="button" className="bg-white text-custom-blue px-5 py-2 rounded-md border border-gray-200">
              Cancel
            </button>
          </AlertDialogTrigger>
          <AlertDialogOverlay className="bg-[#000]/90">
            <AlertDialogContent>
              <div className="mb-6">
                <AlertDialogTitle className="font-semibold text-lg text-black leading-[24.51px] mb-2">
                  Are you sure you want to quit?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-grey-500 text-base leading-[21.79px] ">
                  Your progress won’t be saved
                </AlertDialogDescription>
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel className="text-custom-blue h-auto py-[15.5px] px-4 rounded-[5px]">No, Wait</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    goToStep(2);
                    router.replace("/admin/dashboard");
                  }}
                  className="bg-primary-blue-300 text-white h-auto py-[15.5px] px-4 rounded-[5px]"
                >
                  Yes Cancel
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialogOverlay>
        </AlertDialog>

        {/* Submit Button */}
        <button
          type="submit"
          form={formId}
          className="bg-custom-blue text-white px-3 lg:px-5 py-2 rounded-md disabled:opacity-50"
          disabled={isSubmitting || loading}
        >
          {isSubmitting || loading ? "Submitting..." : submitText ? submitText : "Save and go to next step"}
        </button>
      </div>
    </div>
  );
};

export default StepHeader;
