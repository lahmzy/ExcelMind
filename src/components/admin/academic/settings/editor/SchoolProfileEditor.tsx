"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { FormType } from "@/components/admin/dashboard/school-setup/steps/SchoolProfile";
import SchoolProfileForm from "@/components/admin/setup-forms/SchoolProfileForm";
import { UPDATE_ORGANIZATION_PROFILE, UPDATE_SCHOOL_ACADEMIC_SESSION } from "@/hooks/graphql/mutations/admin/settings/mutation";
import { GET_CURRENT_ACADEMIC_SESSION } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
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

  const [updateAcademicSession, { loading: isSessionUpdating }] = useMutation(UPDATE_SCHOOL_ACADEMIC_SESSION, {
    onCompleted: (data) => {
      if (data?.admin_updateAcademicSession.status === "success") {
        toast.success(data.admin_updateAcademicSession.message || "Updated successfully");
      }
      if (data?.admin_updateAcademicSession.status === "error") {
        toast.error(data.admin_updateAcademicSession.message || "Error updating Session");
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_CURRENT_ACADEMIC_SESSION }],
  });

  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();

  async function onSubmit(val: FormType) {
    // update academic session
    const sessionPayload = {
      endDate: val.sessionDuration.to,
      startDate: val.sessionDuration.from,
      // sessionYear: val.sessionYear,
      id: val.id,
      terms: val.terms.map((item, i) => {
        return {
          endDate: item.duration.to,
          startDate: item.duration.from,
          name: `Term ${i + 1}`,
          id: item.id,
          termPlacementPosition: i + 1,
          isActive: item.isActive || false,
        };
      }),
    };

    await updateAcademicSession({
      variables: {
        updateAcademicSessionInput: {
          ...sessionPayload,
        },
      },
    });

    // UPDATE SCHOOL PROFILE
    let fileUploadUrl = "";
    if (val.logo && typeof val.logo === "object" && "size" in val.logo) {
      fileUploadUrl = (await initiateFileUpload(val.logo)) || "";
    }

    await updateSchoolProfile({
      variables: {
        updateOrganizationInput: {
          country: val.country,
          logo: fileUploadUrl || val.logo || "",
          state: val.state,
        },
      },
    });
  }

  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Edit School Profile"
        formId="schoolProfileForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=school-profile"
        isSubmitting={isUpdating || isFileUploading || isSessionUpdating}
      />

      <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
        <h1 className="text-lg font-medium">School Profile</h1>
        <SchoolProfileForm onSubmit={onSubmit} />
      </section>
    </div>
  );
};

export default SchoolProfileEditor;
