"use client"

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import SchoolProfileForm from "@/components/admin/setup-forms/SchoolProfileForm";
import { CREATE_ACADEMIC_SESSION } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { SchoolProfileData } from "@/types/school-profile";
import { useMutation } from "@apollo/client";
import React from "react";
import { toast } from "sonner";

const SchoolProfileEditor = () => {
  const [createAcademicSession, { loading }] = useMutation(CREATE_ACADEMIC_SESSION);

  async function onSubmit(val: SchoolProfileData) {
    const sessionPayload = {
      endDate: new Date(val.sessionEndDate).toISOString(),
      sessionYear: val.sessionYear,
      startDate: new Date(val.sessionStartDate).toISOString(),
      terms: val.terms.map((item, i) => {
        return {
          endDate: new Date(item.endDate).toISOString(),
          startDate: new Date(item.startDate).toISOString(),
          name: `Term ${i + 1}`,
          termPlacementPosition: i,
        };
      }),
    };
    const result = await createAcademicSession({
      variables: {
        createAcademicSessionInput: {
          ...sessionPayload,
        },
      },
    });

    if (result.data.createAcademicSession?.status === "error") {
      toast.error(result.data.createAcademicSession.message);
    }
    if (result.data?.createAcademicSession.status === "success") {
      toast.success(result.data.createAcademicSession.message);
    }
  }
  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Edit School Profile"
        formId="classStructureForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=class-structure"
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">Class Structure</h1>
        <SchoolProfileForm onSubmit={onSubmit} />
      </section>
    </div>
  );
};

export default SchoolProfileEditor;
