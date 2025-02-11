"use client";

import ClassStructure from "@/components/admin/dashboard/school-setup/steps/ClassStructure";
import SchoolFees from "@/components/admin/dashboard/school-setup/steps/SchoolFees";
import SchoolProfile from "@/components/admin/dashboard/school-setup/steps/SchoolProfile";
import AssessmentSetup from "@/components/admin/dashboard/school-setup/steps/AssessmentSetup";
import useSchoolSetupStore from "@/store/school-setup-store";

const SchoolSetupPage = () => {
  const { step } = useSchoolSetupStore();

  return (
    <div className="max-w-[85%] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {step === 2 && <SchoolProfile  />}
      {step === 3 && <ClassStructure  />}
      {step === 4 && <AssessmentSetup  />}
      {step === 5 && <SchoolFees  />}
    </div>
  );
};

export default SchoolSetupPage;
