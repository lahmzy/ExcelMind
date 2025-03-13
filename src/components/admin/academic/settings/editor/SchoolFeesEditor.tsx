"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import SchoolFeesForm, { FormType } from "@/components/admin/setup-forms/SchoolFeesForm";
import { CREATE_SCHOOL_FEES_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { UPDATE_SCHOOL_FEES_STRUCTURE } from "@/hooks/graphql/mutations/admin/settings/mutation";
import { GET_SCHOOL_FEES } from "@/hooks/graphql/queries/admin/useSchoolFees";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const SchoolFeesEditor = () => {
  const router = useRouter();

  const [admin_updateSchoolFeeSetup, { loading }] = useMutation(UPDATE_SCHOOL_FEES_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_updateSchoolFeeSetup.status === "success") {
        toast.success(data.admin_updateSchoolFeeSetup.message || "School fees setup created successfully");
        router.push("/admin/academic/settings?tab=fees");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create school fees setup");
    },
    refetchQueries: [{ query: GET_SCHOOL_FEES }],
  });

  const handleSubmit = async (formData: FormType) => {
    console.log("Form Data:", formData);
    try {
      const result = await admin_updateSchoolFeeSetup({
        variables: {
          updateSchoolFeeSetupInput: {
            schoolFees: formData.fields,
          },
        },
      });

      if (result.data.admin_updateSchoolFeeSetup?.status === "error") {
        toast.error(result.data.admin_updateSchoolFeeSetup.message);
      }
    } catch (error) {
      console.log(error);
      toast.error((error as any)?.message || "An error occurred while submitting the form.");
    }
  };

  return (
    <div>
      <div className="w-full space-y-16">
        <StepHeader
          name="Manage Fees"
          formId="schoolFeesForm"
          submitText="Save changes"
          customLink="/admin/academic/settings?tab=fees"
          isSubmitting={loading}
        />

        <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
          <h1 className="text-lg font-medium">Fees Setup</h1>
          <SchoolFeesForm onSubmit={handleSubmit} />
        </section>
      </div>
    </div>
  );
};

export default SchoolFeesEditor;
