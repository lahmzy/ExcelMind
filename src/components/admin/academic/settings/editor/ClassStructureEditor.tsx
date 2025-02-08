"use client";

import StepHeader from "@/components/admin/school-setup/StepHeader";
import ClassForm from "@/components/admin/school-setup/steps/setup-forms/ClassForm";
import { CREATE_CLASS_STRUCTURE } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { ClassFormData } from "@/types/class_structure";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const ClassStructureEditor = () => {
  const router = useRouter();
  const [createClassStructure, { loading }] = useMutation(CREATE_CLASS_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.createClassStructure.status === "success") {
        toast.success(data.createClassStructure.message || "Class structure created successfully");
        router.push("/admin/academic/settings?tab=class-structure");
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async (formData: ClassFormData) => {
    const transformedData = {
      createClassStructureInput: [
        {
          structureType: "JSS",
          classLevels: formData.juniorSecondary.map((level) => ({
            className: level.className,
            arms: level.classArms.map((arm) => ({ name: arm })),
          })),
        },
        {
          structureType: "SSS",
          classLevels: formData.secondarySchool.map((level) => ({
            className: level.className,
            arms: level.classArms.map((arm) => ({ name: arm })),
          })),
        },
      ],
    };

    await createClassStructure({
      variables: transformedData,
    });
  };

  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Add or Delete Classes"
        formId="classStructureForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=class-structure"
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">Class Structure</h1>
        <ClassForm onSubmit={handleSubmit} />
      </section>
    </div>
  );
};
