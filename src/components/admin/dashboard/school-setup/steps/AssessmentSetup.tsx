"use client";

import AssessmentForm from "@/components/admin/setup-forms/AssesmentForm";
import { CREATE_ASSESSMENT_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { GET_ORGANIZATION_SETUP } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { AssessmentFormData } from "@/types/assessment";
import { useMutation } from "@apollo/client";
import React from "react";
import { toast } from "sonner";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";


const AssessmentStructure = () => {
  const { steps } = useOnboardingSteps();
  const { goToStep } = useSchoolSetupStore();

  const [createAssessmentSetup, { loading }] = useMutation(CREATE_ASSESSMENT_SETUP, {
    onCompleted: (data) => {
      if (data?.admin_createAssessmentSetup.status === "success") {
        toast.success(data.admin_createAssessmentSetup.message || "Assessments created successfully");
        goToStep(5);
      }
    },
    refetchQueries: [{ query: GET_ORGANIZATION_SETUP }],
  });

  async function onSubmit(val: AssessmentFormData) {
    try {
      const result = await createAssessmentSetup({
        variables: {
          createAssessmentSetupInput: val,
        },
      });

      if (result.data.admin_createAssessmentSetup?.status === "error") {
        toast.error(result.data.admin_createAssessmentSetup.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while submitting the form.");
    }
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="assessmentStructureForm" isSubmitting={loading} />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />

        <div className="col-span-1 lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-2 lg:p-6 space-y-6">
          <h1 className="font-semibold opacity-80">Assessment Structure</h1>
          <AssessmentForm onSubmit={onSubmit} />
        </div>
      </section>
    </main>
  );
};

export default AssessmentStructure;
