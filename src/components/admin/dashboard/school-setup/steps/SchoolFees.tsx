"use client";

import SchoolFeesForm, { FormType } from "@/components/admin/setup-forms/SchoolFeesForm";
import { CREATE_SCHOOL_FEES_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { GET_ORGANIZATION_SETUP } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

const SchoolFees = () => {
  const router = useRouter();
  const { steps } = useOnboardingSteps();

  const [createSchoolFeesSetup, { loading }] = useMutation(CREATE_SCHOOL_FEES_SETUP, {
    onCompleted: (data) => {
      if (data?.admin_createSchoolFeeSetup.status === "success") {
        toast.success(data.admin_createSchoolFeeSetup.message || "School fees setup created successfully");
        router.push("/admin/dashboard");
      }
    },
    refetchQueries: [{ query: GET_ORGANIZATION_SETUP }],
  });

  async function onSubmit(val: FormType) {
    console.log(val);
    // const payload = val.fields.flatMap((item) => item.feeEntries);
    try {
      const result = await createSchoolFeesSetup({
        variables: {
          createSchoolFeeSetupInput: {
            schoolFees: val.fields,
          },
        },
      });

      if (result.data.admin_createSchoolFeeSetup?.status === "error") {
        toast.error(result.data.admin_createSchoolFeeSetup.message);
      }
    } catch (error) {
      console.log(error);
      toast.error((error as any)?.message || "An error occurred while submitting the form.");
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
