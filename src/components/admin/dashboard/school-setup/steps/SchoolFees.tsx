"use client";

import SchoolFeesForm, { FormType } from "@/components/admin/setup-forms/SchoolFeesForm";
import { CREATE_SCHOOL_FEES_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

const SchoolFees = () => {
  const { steps } = useOnboardingSteps();
  const { goToStep, updateCompletedSteps } = useSchoolSetupStore();

  const [createSchoolFeesSetup, { loading }] = useMutation(CREATE_SCHOOL_FEES_SETUP, {
    onCompleted: (data) => {
      if (data?.createSchoolFeesSetup.status === "success") {
        toast.success(data.createSchoolFeesSetup.message || "School fees setup created successfully");
        goToStep(1);
        updateCompletedSteps(5);
      }
    },
  });

  async function onSubmit(val: FormType) {
    console.log("Form Values:", val);
    const payload = val.fields.flatMap((item) => item.fees);
    try {
      const result = await createSchoolFeesSetup({
        variables: {
          createSchoolFeesSetupInput: {
            schoolFees: payload,
          },
        },
      });

      if (result.data.createSchoolFeesSetup?.status === "error") {
        toast.error(result.data.createSchoolFeesSetup.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while submitting the form.");
    }
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="schoolFeesForm" isSubmitting={loading} />
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />

        <SchoolFeesForm onSubmit={onSubmit} />
      </section>
    </main>
  );
};

export default SchoolFees;
