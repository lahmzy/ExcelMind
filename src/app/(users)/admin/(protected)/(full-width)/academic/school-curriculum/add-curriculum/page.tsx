"use client";

import AddCurriculumForm, { FormType } from "@/components/admin/academic/school-curriculum/admin-curriculum/AddCurriculumForm";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { CloseCircle, InfoCircle } from "iconsax-react";
import { useState } from "react";

const Page = () => {
  const [guideLines, setGuideLines] = useState<boolean>(true);

  const handleSubmit = async (formData: FormType) => {

    console.log(formData)
  };

  return (
    <section className="w-full mt-8 px-[54px]">
      {guideLines && (
        <div className="flex justify-between bg-[#CCF2E3] rounded-[4px] px-6 py-6 mb-8">
          <div className="flex flex-col gap-4">
            <header className="flex items-center gap-3">
              <InfoCircle size={24} color="#00BF71" />
              <h1 className="text-lg font-bold text-black">School Curriculum Setup Guidelines</h1>
            </header>
            <p className="text-base font-normal text-em-black max-w-[1128px]">
              Ensure your school&apos;s curriculum follows your country’s official educational standards. Adhere to approved national
              or institutional frameworks for consistency, compliance, and effective learning. Refer to official guidelines if
              unsure.
            </p>
          </div>
          <CloseCircle size={16} color="#1F2D3B" onClick={() => setGuideLines(false)} />
        </div>
      )}
      <StepHeader name="Add Curriculum" formId="addCurriculum" submitText="Save Changes" isSubmitting={false} />
      <main className="max-w-[956px] flex flex-col justify-center p-8 bg-[#DBE5F0] rounded-[20px] border border-grey-100 mx-auto mt-8">
        <AddCurriculumForm onSubmit={handleSubmit} />
      </main>
    </section>
  );
};

export default Page;
