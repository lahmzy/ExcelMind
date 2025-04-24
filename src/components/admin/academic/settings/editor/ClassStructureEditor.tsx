"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import ClassForm from "@/components/admin/setup-forms/ClassForm";
import { UPDATE_CLASS_STRUCTURE } from "@/hooks/graphql/mutations/admin/settings/mutation";
import { GET_CLASS_STRUCTURES } from "@/hooks/graphql/queries/admin/useClassStructure";
import { ClassFormData } from "@/types/class_structure";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const ClassStructureEditor = () => {
  const router = useRouter();

  const [updateClassStructure, { loading }] = useMutation(UPDATE_CLASS_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_updateClassStructure.status === "success") {
        toast.success(data.admin_updateClassStructure.message || "Class structure updated successfully");
        router.push("/admin/academic/settings?tab=class-structure");
      } else {
        toast.error(data.admin_updateClassStructure.message || "An error occurred updating class structure");
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_CLASS_STRUCTURES, variables: { getClassStructuresId: "" } }],
  });

  const handleSubmit = async (formData: ClassFormData) => {
    const transformedData = {
      updateClassStructureInput: formData.classStructure,
    };

    await updateClassStructure({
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
        isSubmitting={loading}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">Class Structure</h1>
        <ClassForm onSubmit={handleSubmit} />
      </section>
    </div>
  );
};
