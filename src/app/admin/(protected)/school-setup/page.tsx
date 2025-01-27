"use client";

import { useSearchParams } from "next/navigation";
import SchoolFees from "@/components/admin/school-setup/steps/SchoolFees";
import SchoolProfile from "@/components/admin/school-setup/steps/SchoolProfile";
import ClassStructure from "@/components/admin/school-setup/steps/ClassStructure";
import AssessmentSetup from "@/components/admin/school-setup/steps/AssessmentSetup";

const SchoolSetupPage = () => {
  const searchParams = useSearchParams();
  const step = searchParams.get("step");

  return (
    <div>
      {step === "2" && <SchoolProfile step={step} />}
      {step === "3" && <ClassStructure step={step} />}
      {step === "4" && <AssessmentSetup step={step} />}
      {step === "5" && <SchoolFees step={step} />}
    </div>
  );
};

export default SchoolSetupPage;
