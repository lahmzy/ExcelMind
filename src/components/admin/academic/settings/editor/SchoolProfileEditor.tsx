"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { FormType } from "@/components/admin/dashboard/school-setup/steps/SchoolProfile";
import SchoolProfileForm from "@/components/admin/setup-forms/SchoolProfileForm";
import { UPDATE_ORGANIZATION_PROFILE } from "@/hooks/graphql/mutations/admin/settings/mutation";
import { GET_CURRENT_USER } from "@/hooks/graphql/queries/useCurrenUser";
import { GET_ORGANIZATION_INFO } from "@/hooks/graphql/queries/useOrganizationInfo";
import useFileUpload from "@/hooks/useFileUpload";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";

const SchoolProfileEditor = () => {
  const [updateSchoolProfile, { loading: isUpdating }] = useMutation(UPDATE_ORGANIZATION_PROFILE, {
    onCompleted: (data) => {
      if (data?.admin_updateOrganizationProfile.status === "success") {
        toast.success(data.admin_updateOrganizationProfile.message || "School profile updated successfully");
        return;
      }
      if (data?.admin_updateOrganizationProfile.status === "error") {
        toast.error(data.admin_updateOrganizationProfile.message || "Error updating profile");
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_ORGANIZATION_INFO }, { query: GET_CURRENT_USER }],
  });

  // const [updateAcademicSession, { loading }] = useMutation(CREATE_OR_UPDATE_ACADEMIC_SESSION);

  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();

  async function onSubmit(val: FormType) {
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

    // update academic session
    const sessionPayload = {
      endDate: val.sessionDuration.to,
      startDate: val.sessionDuration.from,
      sessionYear: val.sessionYear,
      id: val.id,
      terms: val.terms.map((item, i) => {
        return {
          endDate: item.duration.to,
          startDate: item.duration.from,
          name: `Term ${i + 1}`,
          termPlacementPosition: i + 1,
          isActive: item.isActive || false,
        };
      }),
    };
    // const result = await updateAcademicSession({
    //   variables: {
    //     createAcademicSessionInput: {
    //       ...sessionPayload,
    //     },
    //   },
    //   refetchQueries: [{ query: GET_ORGANIZATION_INFO }],
    // });

    if (updateResult.data.admin_updateOrganizationProfile?.status === "error") {
      toast.error(updateResult.data.admin_updateOrganizationProfile.message);
    }

    // if (result.data.admin_createAcademicSession?.status === "error") {
    //   toast.error(result.data.admin_createAcademicSession.message);
    // }
    if (
      // update academic session
      // result.data?.createAcademicSession.status === "success" &&
      updateResult.data.admin_updateOrganizationProfile?.status === "success"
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
        isSubmitting={isUpdating || isFileUploading}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">School Profile</h1>
        <SchoolProfileForm onSubmit={onSubmit} />
      </section>
    </div>
  );
};

export default SchoolProfileEditor;
