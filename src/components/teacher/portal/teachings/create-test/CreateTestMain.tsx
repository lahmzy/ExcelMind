"use client";

import FormButton from "@/components/form/FormButton";
import { useAssessmentManagement } from "@/hooks/graphql/mutations/teacher/teachings/useAssessmentManagement";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import useTermSession from "@/store/attendance-store";
import { AssessmentType } from "@/types/assessment";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "iconsax-react";
import { useParams, useRouter } from "next/navigation";
import { useQueryState } from "nuqs";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { default as CreateCAStepOne, default as CreateTestStepOne } from "./CreateTestStepOne";
import CreateTestStepTwo from "./CreateTestStepTwo";
import { default as ScheduleCA, default as ScheduleTest } from "./ScheduleTest";

export const AssignmentFormSchema = z.object({
  //   assessmentType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]), //remove from form during submission
  assigneeIds: z
    .array(
      z.object({
        id: z.string(),
        fullName: z.string(),
        classLevel: z.object({ className: z.string().nullish(), classArmName: z.string().nullish(), id: z.string() }).nullish(),
      }),
    )
    .optional(),
  classArmIds: z.array(z.string()).optional(),
  dueDate: z
    .date()
    .transform((val) => new Date(val).toISOString())
    .optional(),
  isDraft: z.boolean(),
  name: z.string().optional(),
  notificationChannels: z.array(z.enum(["EMAIL", "SMS", "IN_APP", "PUSH", "SMS", "WHATSAPP"])).optional(),
  points: z.union([
    z.string(),
    z
      .number()
      .or(z.string().transform((val) => parseFloat(val)))
      .refine((val) => !isNaN(val), "'Points' must be a valid number"),
  ]),
  questions: z.array(
    z.object({
      correctAnswer: z
        .object({
          text: z.string(),
          id: z.string(),
        })
        .nullish(),
      id: z.string().optional(),
      mediaType: z.enum(["IMAGE", "VIDEO", "AUDIO", "DOCUMENT"]).optional(),
      medialUrl: z.string().optional(),
      medialFile: z.any().optional(),
      name: z.string(),
      options: z
        .array(
          z.object({
            id: z.string(),
            text: z.string(),
          }),
        )
        .nullish(),
      orderIndex: z.number(),
      questionType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]),
    }),
  ),
  scheduledPublishDate: z
    .date()
    .transform((val) => new Date(val).toISOString())
    .optional(),
  scheduledPublishTime: z.string().optional(),
  subjectId: z.string(),
  termId: z.string(),
});

export type AssignmentFormType = z.infer<typeof AssignmentFormSchema>;

const CreateTestMain = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useQueryState("step", {
    defaultValue: "1",
  });

  const params = useParams<{ subjectId: string; classId: string }>();
  const [questionType, setQuestionType] = useState<"mcq" | "shortAnswer">("mcq");

  const { createOrUpdateAssessment, loading } = useAssessmentManagement();

  const form = useForm<AssignmentFormType>({
    defaultValues: {
      // assigneeIds: [],
      classArmIds: [],
      dueDate: "",
      isDraft: false,
      name: "",
      notificationChannels: ["IN_APP"],
      points: 0,
      questions: [],
      // scheduledPublishDate: "",
      // scheduledPublishTime: "",
      subjectId: "",
      termId: "",
    },
    resolver: zodResolver(AssignmentFormSchema),
  });

  const totalPoints = form.watch("points");
  const assessmentName = form.watch("name");
  const dueDate = form.watch("dueDate");

  console.log(form.formState.errors);

  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTeacherTerms();

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      console.log(currentTerm);
      if (currentTerm) {
        setTerm({ termId: currentTerm?.id, termLabel: currentTerm.name });
      }
    }
  }, [schoolTerm, setTerm]);

  async function submitAssignment(val: AssignmentFormType) {
    console.log(val);

     try {
          // We don't need to send student IDs to the backend
          // If we wanted to send them, we would need to filter by selected classes
          const studentIds = val?.assigneeIds?.map(item => item.id) || [];
    
        
          const uniqueClassArmIds = Array.from(new Set(val.classArmIds));
        
      
          const formattedData = {
            id: null,
            name: val.name || "",
            type: AssessmentType.ASSIGNMENT,
            subjectId: params.subjectId,
            termId: term?.termId || "",
            dueDate: val.dueDate || new Date().toISOString(),
            classArmIds:uniqueClassArmIds || [],
            // Don't send assigneeIds as they're not needed
            assigneeIds: studentIds || [],
            points: Number(val.points),
            isDraft: val.isDraft,
            notificationChannels: val.notificationChannels || ["IN_APP"],
            questions: val.questions.map((q, index) => ({
              name: q.name,
              questionType: q.questionType,
              orderIndex: index,
              mediaType: q.mediaType || null,
              mediaUrl: q.medialUrl || null,
              points: Number(val.points) / val.questions.length,
              options: q.options || [],
              correctAnswer: q.correctAnswer || null,
            })),
          };
    
          const settings = {
            showAnswersImmediatelyAfterGrading: false,
            showAnswersImmediatelyAfterSelection: false,
            stopAcceptingSubmissions: false,
          };
    
          const result = await createOrUpdateAssessment(
            formattedData,
            AssessmentType.ASSIGNMENT,
            params.subjectId,
            term?.termId || "",
            val.isDraft,
            settings,
          );
    
          if (result?.status === "success") {
            toast.success(result.message);
            router.push(`/teacher/teachings/${params.classId}/${params.subjectId}?tab=assignments`);
          }
        } catch (error: any) {
          toast.error(error.message || "Failed to create assignment");
        }
  }

  return (
    <div className={`p-4 py-8 flex flex-col gap-6 max-w-${currentStep === "1" ? "1000px" : "full"}`}>
      <FormProvider {...form}>
        <form action="" onSubmit={form.handleSubmit(submitAssignment)}>
          <div className="mb-3 flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2 cursor-pointer">
              <ArrowLeft
                size={16}
                color="#000"
                onClick={() => {
                  router.back();
                }}
              />
              <h2 className="text-lg font-bold">Create Test</h2>
            </div>
            {currentStep === "2" && (
              <div className="w-fit text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200">
                <div className="py-[15.5px] pl-4">
                  <ScheduleTest />
                  {/* loading={loading} */}
                </div>
                <FormButton
                  isLoading={loading}
                  type="submit"
                  className="rounded-none p-1 py-[15.5px] bg-button font-medium text-sm text-white h-auto pr-4"
                >
                  Publish Test
                </FormButton>
              </div>
            )}
          </div>
          {currentStep === "1" && <CreateTestStepOne setCurrentStep={setCurrentStep} />}

          {currentStep === "2" && <CreateTestStepTwo setCurrentStep={setCurrentStep} />}
        </form>
      </FormProvider>
    </div>
  );
};

export default CreateTestMain;
