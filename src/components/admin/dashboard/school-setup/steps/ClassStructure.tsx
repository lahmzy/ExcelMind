import ClassForm from "@/components/admin/setup-forms/ClassForm";
import { CREATE_CLASS_STRUCTURE } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { ClassFormData } from "@/types/class_structure";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

const ClassStructure = () => {
  const { updateStep, updateCompletedSteps } = useSchoolSetupStore();
  const { steps } = useOnboardingSteps();

  const [createClassStructure, { loading }] = useMutation(CREATE_CLASS_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.createClassStructure.status === "success") {
        toast.success(data.createClassStructure.message || "Class structure created successfully");
        updateStep(4);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async (formData: ClassFormData) => {
    console.log({ formData });
    updateCompletedSteps(3);
    updateStep(4);
    // const transformedData = {
    // createClassStructureInput: formData.classStructure,
    // createClassStructureInput: [
    //   {
    //     structureType: "JSS",
    //     classLevels: formData.juniorSecondary.map((level) => ({
    //       className: level.className,
    //       arms: level.classArms.map((arm) => ({ name: arm })),
    //     })),
    //   },
    //   {
    //     structureType: "SSS",
    //     classLevels: formData.secondarySchool.map((level) => ({
    //       className: level.className,
    //       arms: level.classArms.map((arm) => ({ name: arm })),
    //     })),
    //   },
    // ],
    // };

    // await createClassStructure({
    //   variables: transformedData,
    // });
  };

  // updateStep(4);

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="classStructureForm" />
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
