"use client";
import CreateAssignmentStepOne from "@/components/teacher/portal/teachings/CreateAssignment/CreateAssignmentStepOne";
import CreateAssignmentStepTwo from "@/components/teacher/portal/teachings/CreateAssignment/CreateAssignmentStepTwo";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormType } from "@/components/teacher/portal/teachings/CreateAssignment/CreateAssignmentStepTwo";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { Button } from "@/components/ui/button";

const Page = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [questionType, setQuestionType] = useState<"mcq" | "shortAnswer">("mcq");

  const handleSubmit = async (formData: FormType) => {
        console.log(formData.questions)
   
  };
  

  return (
    <div className={`p-4 py-8 flex flex-col gap-6 max-w-${currentStep === 1 ? "1000px" : "full"}`}>
      <div className="flex items-center gap-2 justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.back()}>
          <ArrowLeft />
          <h2 className="text-lg font-bold">Create Assignments</h2>
        </div>
     {currentStep === 2 &&  <Button form="createAssignment" type="submit" className="h-[39px] px-4 rounded-[5px] bg-primary-blue-300 text-background font-medium text-sm">
       Publish Assignment
      </Button>}
      </div>
      
      {currentStep === 1 && (
        <CreateAssignmentStepOne questionType={questionType} setQuestionType={setQuestionType} setCurrentStep={setCurrentStep} />
      )}

      {currentStep === 2 && <CreateAssignmentStepTwo onSubmit={handleSubmit} questionType={questionType} setCurrentStep={setCurrentStep} />}
    </div>
  );
};

export default Page;
