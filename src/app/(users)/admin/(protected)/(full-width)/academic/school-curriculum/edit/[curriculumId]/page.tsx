"use client";

import AddCurriculumForm, { FormType } from "@/components/admin/academic/school-curriculum/admin-curriculum/AddCurriculumForm";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { ADMIN_UPDATE_CURRICULUM } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import useAdminGetCurriculumDetail from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculumDetail";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useMutation } from "@apollo/client";
import { CloseCircle, InfoCircle } from "iconsax-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const Page = () => {
  const [guideLines, setGuideLines] = useState<boolean>(true);

  const { classesWithArms, classLevels } = useClassWithArms();
  const { academicYear } = useCurrentAcademicSession();

  const params = useParams<{ curriculumId: string }>();

  const { data: curriculumDetail, loading: editLoading } = useAdminGetCurriculumDetail({ id: params?.curriculumId });

  const router = useRouter();

  const resourcesLink = curriculumDetail?.resources?.find((item) => item?.type === "LINK")

  const [updateCurriculum, { loading }] = useMutation(ADMIN_UPDATE_CURRICULUM, {
    // refetchQueries: [{ query: ADMIN_GET_CURRICULUM}],
    // awaitRefetchQueries: true,
    onCompleted: (data) => {
      toast.success(data.admin_updateCurriculum.message);
      router.back();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async (formData: FormType) => {
    await updateCurriculum({
      variables: {
        adminUpdateCurriculumId: params?.curriculumId || "",
        input: {
          classLevel: formData?.curriculum[0].schoolLevel,
          title: formData?.curriculum[0].title,
          description: formData?.curriculum[0].description,
          academicSessionId: academicYear?.id,
        },
      },
    });
  };

  const transformedArms = classLevels?.map((item) => ({
    value: item?.id,
    label: `${item?.className}`,
  }));

  if(editLoading) return  <p className=" text-em black min-h-[200px] font-medium flex justify-center items-center">Loading form Details</p>

  return (
    <section className="w-full mt-8 px-[54px]">
        {guideLines && (
          <div className="flex justify-between bg-[#CCF2E3] rounded-[4px] px-6 py-6 mb-8">
            <div className="flex flex-col gap-4">
              <header className="flex items-center gap-3">
                <InfoCircle size={24} color="#00BF71" />
                <h1 className="text-lg font-bold text-black">School Curriculum Setup Guidelines</h1>
              </header>
              <p className="text-base font-normal text-em-black max-w-[1128px]">
                Ensure your school&apos;s curriculum follows your country’s official educational standards. Adhere to approved
                national or institutional frameworks for consistency, compliance, and effective learning. Refer to official
                guidelines if unsure.
              </p>
            </div>
            <CloseCircle size={16} color="#1F2D3B" onClick={() => setGuideLines(false)} />
          </div>
        )}      
      <StepHeader name="Edit Curriculum" formId="addCurriculum" submitText="Save Changes" isSubmitting={loading} />
      <main className="max-w-[956px] flex flex-col justify-center p-8 bg-[#DBE5F0] rounded-[20px] border border-grey-100 mx-auto mt-8">
        <AddCurriculumForm
          editMode
          classLevel={curriculumDetail?.classLevel}
          title={curriculumDetail?.title}
          fileSize={curriculumDetail?.fileSize || 0}
          resources={curriculumDetail?.resources?.[0]?.url || ""}
          description={curriculumDetail?.description || ""}
          transformedArms={transformedArms}
          onSubmit={handleSubmit}
          externalLink={resourcesLink?.url}
        />
      </main>
    </section>
  );
};

export default Page;
