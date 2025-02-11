"use client";

import UsersIcon from "@/components/icons/UsersIcon";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import { cn } from "@/lib/utils";
import useSchoolSetupStore from "@/store/school-setup-store";
import { Check, TickCircle } from "iconsax-react";
import { Circle } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import StudentUploadModal from "./AddUsers/StudentUploadModal";
import TeacherUploadModal from "./AddUsers/TeacherUploadModal";
import StepTracker from "./school-setup/StepTracker";

export default function OnboardingCards() {
  const { isStudentComplete, isTeacherComplete } = useSchoolSetupStore();

  const { steps } = useOnboardingSteps();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-12">
      {/* Card 1 */}
      <section className="space-y-4 w-full  lg:col-span-3">
        <h1>1.</h1>
        <StepTracker steps={steps} />
      </section>

      {/* Card 2 */}
      <section className="space-y-4 w-full lg:col-span-2">
        <h1>2.</h1>
        <div className="rounded-lg bg-white p-6 shadow-md flex flex-col items-center gap-2">
          <Image src={steps[1].icon} alt="Students Icon" className="h-16 w-16 mb-4" width={16} height={16} />
          <p className="text-center text-sm text-[#302F37] mb-4">{steps[1].description}</p>
          <StudentUploadModal>
            <button
              disabled={isStudentComplete}
              className="rounded-md flex-center h-11 w-44 bg-[#094989] text-sm font-medium text-white hover:bg-blue-700 disabled:bg-[#EDECFE] disabled:border-[0.5px] disabled:border-primary-blue-300 disabled:text-primary-blue-300 disabled:opacity-20"
            >
              <UsersIcon className="h-5 w-5 mr-2" />
              {steps[1].buttonText}
            </button>
          </StudentUploadModal>
        </div>
      </section>

      {/* Card 3 */}
      <section className="space-y-4 w-full lg:col-span-2">
        <h1>3.</h1>
        <div className="rounded-lg bg-white p-6 shadow-md flex flex-col items-center gap-2">
          <Image src={steps[2].icon} alt="Teachers Icon" className="h-16 w-16 mb-4" width={16} height={16} />

          <p className="text-center text-sm text-[#302F37] mb-4">{steps[2].description}</p>
          <TeacherUploadModal>
            <button
              disabled={isTeacherComplete}
              className="rounded-md flex-center h-11 w-44 bg-[#094989] text-sm font-medium text-white hover:bg-blue-700 disabled:bg-[#EDECFE] disabled:border-[0.5px] disabled:border-primary-blue-300 disabled:text-primary-blue-300/5 disabled:opacity-20"
            >
              <UsersIcon className="h-5 w-5 mr-2" />
              {steps[2].buttonText}
            </button>
          </TeacherUploadModal>
        </div>
      </section>
    </div>
  );
}
