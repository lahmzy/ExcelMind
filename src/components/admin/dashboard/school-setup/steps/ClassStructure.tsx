import ClassForm from "@/components/admin/setup-forms/ClassForm";
import { CREATE_CLASS_STRUCTURE } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { GET_ORGANIZATION_SETUP } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { ClassFormData } from "@/types/class_structure";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

const ClassStructure = () => {
  const { goToStep } = useSchoolSetupStore();
  const { steps } = useOnboardingSteps();

  const [createClassStructure, { loading }] = useMutation(CREATE_CLASS_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_createClassStructure.status === "success") {
        toast.success(data.admin_createClassStructure.message || "Class structure created successfully");
        goToStep(4);
      }
    },
    refetchQueries: [{ query: GET_ORGANIZATION_SETUP }],
  });

  const handleSubmit = async (formData: ClassFormData) => {
    try {
      const result = await createClassStructure({
        variables: {
          createClassStructureInput: formData.classStructure,
        },
      });
      if (result.data.admin_createClassStructure?.status === "error") {
        toast.error(result.data.admin_createClassStructure.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="classStructureForm" isSubmitting={loading} />
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />
        <div className="col-span-1 lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-6 space-y-6">
          <h1 className="font-semibold opacity-80">Class Structure</h1>
          <ClassForm onSubmit={handleSubmit} />
        </div>
      </section>
    </main>
  );
};

export default ClassStructure;
