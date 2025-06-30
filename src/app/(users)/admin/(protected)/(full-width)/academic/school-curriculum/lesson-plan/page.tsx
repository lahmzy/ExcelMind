"use client";

import LessonPlanConfigurationForm, {
  FormType,
} from "@/components/admin/academic/school-curriculum/lesson-plan/LessonPlanConfigurationForm";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { ADMIN_CREATE_LESSON_PLAN_STRUCTURE } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import { useMutation } from "@apollo/client";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";

const Page = () => {
  const [createLessonPlan, { loading }] = useMutation(ADMIN_CREATE_LESSON_PLAN_STRUCTURE, {
    onCompleted: (data) => {
      toast.success(data?.admin_createLessonPlanStructure?.message);
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });


 

  const handleSubmit = async (formData: FormType) => {
    //  console.log(formData)

    await createLessonPlan({
      variables: {
        input: {
          templateUrls:[formData?.lessonPlanTemplate],
          timeOfTheDay: formData?.deadlineTimeOfWeek,
          specialInstructions: formData?.specialInstruction,
          autoRemindTeachers: formData?.autoRemindTeacher,
          submissionDayOfTheWeek: formData?.deadlineDayOfWeek,
          submissionFrequency: formData?.submissionFrequency,
        },
      },
    });
  };

  return (
    <section className="w-full mt-8 px-[54px]">
      <StepHeader name="Lesson Plan Configuration" formId="lessonPlan" submitText="Save Settings" isSubmitting={loading} />
      <main className="max-w-[956px] flex flex-col justify-center p-8 bg-[#DBE5F0] rounded-[20px] border border-grey-100 mx-auto mt-8">
        <LessonPlanConfigurationForm onSubmit={handleSubmit} />
      </main>
    </section>
  );
};

export default Page;
