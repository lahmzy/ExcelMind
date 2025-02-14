"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import AssessmentForm from "@/components/admin/setup-forms/AssesmentForm";
import { CREATE_ASSESSMENT_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { AssessmentFormData } from "@/types/assessment";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const AssessmentEditor = () => {
  const router = useRouter();

  const [createAssessmentSetup, { loading }] = useMutation(CREATE_ASSESSMENT_SETUP, {
    onCompleted: (data) => {
      if (data?.createAssessmentSetup.status === "success") {
        toast.success(data.createAssessmentSetup.message || "Assessment setup created successfully");
        router.push("/admin/academic/settings?tab=assessments");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create assessment setup");
    },
  });

  const handleSubmit = async (formData: AssessmentFormData) => {
    const input = {
      createAssessmentSetupInput: {
        // gradingScales: formData.gradingScales.map((scale) => {
        //   const [start, end] = scale.scoreRange.split("-").map((s) => s.trim());
        //   return {
        //     grade: scale.grade,
        //     remarks: scale.remarks,
        //     rangeStart: parseInt(start),
        //     rangeEnd: parseInt(end),
        //   };
        // }),
        // compulsorySubjects: formData.compulsorySubjects.map((subject) => ({
        //   subjectName: subject.subject,
        //   passMark: parseInt(subject.passMark),
        //   classLevelIds: subject.applicableClasses.split(",").map((s) => s.trim()),
        // })),
        // assessmentStructures: formData.assessmentTypes.map((assessment) => ({
        //   assessmentType: assessment.type,
        //   totalScore: parseInt(assessment.totalScore),
        //   classLevelIds: assessment.applicableClasses.split(",").map((s) => s.trim()),
        // })),
      },
    };

    await createAssessmentSetup({
      variables: input,
    });
  };

  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Manage Assessment Setup"
        formId="assessmentStructureForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=assessments"
        loading={loading}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">Assessment Structure</h1>
        <AssessmentForm onSubmit={handleSubmit} />
      </section>
    </div>
  );
};
