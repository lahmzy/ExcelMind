"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import AssessmentForm from "@/components/admin/setup-forms/AssesmentForm";
import { CREATE_ASSESSMENT_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { UPDATE_ASSESSMENT_STRUCTURE } from "@/hooks/graphql/mutations/admin/settings/mutation";
import { GET_ASSESSMENTS_SETUP } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import { AssessmentFormData } from "@/types/assessment";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const AssessmentEditor = () => {
  const router = useRouter();

  const [updateAssessmentSetup, { loading }] = useMutation(UPDATE_ASSESSMENT_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_updateAssessmentSetup.status === "success") {
        toast.success(data.admin_updateAssessmentSetup.message || "Assessment setup created successfully");
        router.push("/admin/academic/settings?tab=assessments");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create assessment setup");
    },
    refetchQueries: [{ query: GET_ASSESSMENTS_SETUP }],
  });

  const handleSubmit = async (formData: AssessmentFormData) => {
    await updateAssessmentSetup({
      variables: {
        updateAssessmentSetupInput: formData,
      },
    });
  };

  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Manage Assessment Setup"
        formId="assessmentStructureForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=assessments"
        isSubmitting={loading}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">Assessment Structure</h1>
        <AssessmentForm onSubmit={handleSubmit} />
      </section>
    </div>
  );
};
