"use client";

import SchoolFeesForm, { FormType } from "@/components/admin/setup-forms/SchoolFeesForm";
import { CREATE_SCHOOL_FEES_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

const SchoolFees = () => {
  const router = useRouter();
  const { steps } = useOnboardingSteps();
  const { updateCompletedSteps, goToStep } = useSchoolSetupStore();

  const [createSchoolFeesSetup, { loading }] = useMutation(CREATE_SCHOOL_FEES_SETUP, {
    onCompleted: (data) => {
      if (data?.admin_createSchoolFeesSetup.status === "success") {
        toast.success(data.admin_createSchoolFeesSetup.message || "School fees setup created successfully");
        updateCompletedSteps(5);
        goToStep(6);
        router.push("/admin/dashboard");
      }
    },
  });

  async function onSubmit(val: FormType) {
    const payload = val.fields.flatMap((item) => item.fees);
    try {
      const result = await createSchoolFeesSetup({
        variables: {
          createSchoolFeesSetupInput: {
            schoolFees: payload,
          },
        },
      });

      if (result.data.admin_createSchoolFeesSetup?.status === "error") {
        toast.error(result.data.admin_createSchoolFeesSetup.message);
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
