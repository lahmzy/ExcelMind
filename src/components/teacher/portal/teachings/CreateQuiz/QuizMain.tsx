"use client";

import FormButton from "@/components/form/FormButton";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "iconsax-react";
import { useParams, useRouter } from "next/navigation";
import { useQueryState } from "nuqs";
import { useState, useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import useTermSession from "@/store/attendance-store";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import { useAssessmentManagement } from "@/hooks/graphql/mutations/teacher/teachings/useAssessmentManagement";
import { AssessmentType } from "@/types/assessment";
import CreateQuizStepOne from "./CreateQuizStepOne";
import CreateQuizStepTwo from "./CreateQuizStepTwo";
import ScheduleQuiz from "./ScheduleQuiz";

export const QuizFormSchema = z.object({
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
  dueDate: z.date({
    required_error: "Due date is required",
    invalid_type_error: "Please select a valid date",
  }),
  isDraft: z.boolean().optional(),
  name: z.string().min(1, "Quiz name is required"),
  notificationChannels: z.array(z.string()).optional(),
  points: z.coerce.number().min(0),
  questions: z.array(
    z.object({
      name: z.string().min(1, "Question is required"),
      questionType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]),
      mediaType: z.enum(["AUDIO", "DOCUMENT", "IMAGE", "VIDEO"]).nullish(),
      medialUrl: z.string().nullish(),
      medialFile: z.any().nullish(),
      correctAnswer: z
        .object({
          id: z.string(),
          text: z.string(),
        })
        .nullish(),
      options: z
        .array(
          z.object({
            id: z.string(),
            text: z.string(),
          }),
        )
        .optional(),
    }),
  ),
  subjectId: z.string().optional(),
  termId: z.string().optional(),
});

export type QuizFormType = z.infer<typeof QuizFormSchema>;

const QuizMain = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useQueryState("step", {
    defaultValue: "1",
  });

  const params = useParams<{subjectId:string, classId:string}>();
  const [questionType, setQuestionType] = useState<"mcq" | "shortAnswer">("mcq");

  const { createOrUpdateAssessment, loading } = useAssessmentManagement();

  const form = useForm<QuizFormType>({
    defaultValues: {
      classArmIds: [],
      dueDate: new Date(),
      isDraft: false,
      name: "",
      notificationChannels: ["IN_APP"],
      points: 0,
      questions: [],
      subjectId: "",
      termId: "",
    },
    resolver: zodResolver(QuizFormSchema),
  });

  const totalPoints = form.watch("points");
  const quizName = form.watch("name");
  const dueDate = form.watch("dueDate");

  const { setTerm, term } = useTermSession();
  
  const { terms:schoolTerm } = useTeacherTerms();

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      if (currentTerm) {
        setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
      }
    }
   
  }, [schoolTerm, setTerm]);

  async function submitQuiz(val: QuizFormType) {
    try {
      // We don't need to send student IDs to the backend
      // If we wanted to send them, we would need to filter by selected classes
      // const studentIds = val?.assigneeIds?.map(item => item.id) || [];

      // IMPORTANT: In the frontend we collect classArmIds, but the backend API expects them as classLevelIds
      // The transformation happens in prepareAssessmentData function where classArmIds → classLevelIds
      const classArmIds = val.classArmIds || [];
      
      // Log for debugging
      console.log('Submitting quiz with classArmIds (will be sent as classLevelIds):', classArmIds);

      const formattedData = {
        id: null, 
        name: val.name || '',
        type: AssessmentType.QUIZ, 
        subjectId: params.subjectId,
        termId: term?.termId || '',
        dueDate: val.dueDate.toISOString(),
        classArmIds: classArmIds, // These will be mapped to classLevelIds in prepareAssessmentData
        // Don't send assigneeIds as they're not needed
        // assigneeIds: studentIds,
        points: Number(val.points),
        isDraft: val.isDraft,
        notificationChannels: val.notificationChannels || ["IN_APP"],
        questions: val.questions.map((q, index) => {
          // Ensure options is always an array, even if it's empty
          const options = q.options || [];
          
          // For multiple choice questions, ensure the correct answer is in the options
          let correctAnswer = q.correctAnswer;
          if (q.questionType === "MULTIPLE_CHOICE" && correctAnswer) {
            // Make sure the correctAnswer is a reference to an item in the options array
            const correctAnswerId = correctAnswer.id;
            const matchingOption = options.find(opt => opt.id === correctAnswerId);
            correctAnswer = matchingOption || null;
            
            // If no matching option found, log a warning
            if (!matchingOption) {
              console.warn(`Correct answer (${correctAnswerId}) not found in options for question ${index + 1}`);
            }
          }
          
          return {
            name: q.name,
            questionType: q.questionType,
            orderIndex: index,
            mediaType: q.mediaType || null,
            mediaUrl: q.medialUrl || null,
            points: Number(val.points) / val.questions.length,
            options: options,
            correctAnswer: correctAnswer,
          };
        }),
      };

      const settings = {
        showAnswersImmediatelyAfterGrading: true,
        showAnswersImmediatelyAfterSelection: true,
        stopAcceptingSubmissions: false,
      };

      const result = await createOrUpdateAssessment(
        formattedData,
        AssessmentType.QUIZ,
        params.subjectId,
        term?.termId || '',
        val.isDraft,
        settings
      );

      if (result?.status === 'success') {
        toast.success(result.message);
        router.push(`/teacher/teachings/${params.classId}/${params.subjectId}?tab=quizzes`);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to create quiz');
    }
  }

  return (
    <div className={`p-4 py-8 flex flex-col gap-6 max-w-${currentStep === "1" ? "1000px" : "full"}`}>
      <FormProvider {...form}>
        <form action="" onSubmit={form.handleSubmit(submitQuiz)}>
          <div className="mb-3 flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2 cursor-pointer">
              <ArrowLeft
                size={16}
                color="#000"
                onClick={() => {
                  router.back();
                }}
              />
              <h2 className="text-lg font-bold">Create Quiz</h2>
            </div>
            {currentStep === "2" && (
              <div className="w-fit text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200">
                <div className="py-[15.5px] pl-4">
                  <ScheduleQuiz />
                </div>
                <FormButton
                  isLoading={loading}
                  type="submit"
                  onClick={() => form.setValue("isDraft", false)}
                  className="rounded-none p-1 py-[15.5px] bg-button font-medium text-sm text-white h-auto pr-4"
                >
                  Publish Quiz
                </FormButton>
              </div>
            )}
          </div>
          {currentStep === "1" && <CreateQuizStepOne setCurrentStep={setCurrentStep} />}

          {currentStep === "2" && <CreateQuizStepTwo setCurrentStep={setCurrentStep} />}
        </form>
      </FormProvider>
    </div>
  );
};

export default QuizMain;
