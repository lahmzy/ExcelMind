"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import ClassForm from "@/components/admin/setup-forms/ClassForm";
import { CREATE_CLASS_STRUCTURE } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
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

  const [createClassStructure, { loading: loadingCreate }] = useMutation(CREATE_CLASS_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_createClassStructure.status === "success") {
        toast.success(data.admin_createClassStructure.message || "Class structure added successfully");
      }
    },
    refetchQueries: [{ query: GET_CLASS_STRUCTURES, variables: { getClassStructuresId: "" } }],
  });

  const handleSubmit = async (formData: ClassFormData) => {
    const transformedData = {
      updateClassStructureInput: formData.classStructure,
    };

    const newAdditions = formData.classStructure.filter((item) => !item.id);
    const rest = formData.classStructure.filter((item) => item.id);

    console.log({ all: formData.classStructure, newAdditions });

    if (newAdditions?.length > 0) {
      await createClassStructure({
        variables: {
          createClassStructureInput: newAdditions,
        },
      });
    }
    await updateClassStructure({
      variables: {
        updateClassStructureInput: rest,
      },
    });
  };

  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Add or Delete Classes"
        formId="classStructureForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=class-structure"
        isSubmitting={loading || loadingCreate}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">Class Structure</h1>
        <ClassForm onSubmit={handleSubmit} />
      </section>
    </div>
  );
};
