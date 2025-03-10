"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import SchoolProfileForm from "@/components/admin/setup-forms/SchoolProfileForm";
import { CREATE_ACADEMIC_SESSION } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { UPDATE_ORGANIZATION_PROFILE } from "@/hooks/graphql/mutations/admin/settings/mutation";
import useFileUpload from "@/hooks/useFileUpload";
import { SchoolProfileData } from "@/types/school-profile";
import { useMutation } from "@apollo/client";
import React from "react";
import { toast } from "sonner";

const SchoolProfileEditor = () => {
  const [createAcademicSession, { loading }] = useMutation(CREATE_ACADEMIC_SESSION);
  const [updateSchoolProfile, { loading: isUpdating }] = useMutation(UPDATE_ORGANIZATION_PROFILE, {
    onCompleted: (data) => {
      console.log(data);
      if (data?.updateOrganizationProfile.status === "success") {
        toast.success(data.updateOrganizationProfile.message || "School profile updated successfully");
      }
    },
    onError: (error) => {
      console.log(error);
      toast.error(error.message);
    },
  });
  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();

  async function onSubmit(val: SchoolProfileData) {
    // const sessionPayload = {
    //   endDate: val.sessionDuration.to,
    //   startDate: val.sessionDuration.from,
    //   terms: val.terms.map((item, i) => {
    //     return {
    //       endDate: item.duration.to,
    //       startDate: item.duration.from,
    //       name: `Term ${i + 1}`,
    //       termPlacementPosition: i + 1,
    //     };
    //   }),
    // };
    // const result = await createAcademicSession({
    //   variables: {
    //     createAcademicSessionInput: {
    //       ...sessionPayload,
    //     },
    //   },
    // });

    let fileUploadUrl = "";
    if (val.logo && typeof val.logo === "object" && "size" in val.logo) {
      fileUploadUrl = (await initiateFileUpload(val.logo)) || "";
    }
    const updateResult = await updateSchoolProfile({
      variables: {
        updateOrganizationInput: {
          country: val.country,
          logo: fileUploadUrl || val.logo || "",
          state: val.state,
        },
      },
    });
    console.log({ updateResult });
    // if (result.data.createAcademicSession?.status === "error") {
    //   toast.error(result.data.createAcademicSession.message);
    // }
    if (updateResult.data.updateSchoolProfile?.status === "error") {
      toast.error(updateResult.data.updateSchoolProfile.message);
    }

    if (
      // result.data?.createAcademicSession.status === "success" ||
      updateResult.data.updateAcademicSession?.status === "success"
    ) {
      toast.success("Updated Successfully");
    }
  }

  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Edit School Profile"
        formId="schoolProfileForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=school-profile"
        isSubmitting={isUpdating || loading}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">School Profile</h1>
        <SchoolProfileForm onSubmit={onSubmit} />
      </section>
    </div>
  );
};

export default SchoolProfileEditor;
