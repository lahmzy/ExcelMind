"use client";

import FormButton from "@/components/form/FormButton";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "iconsax-react";
import { useParams, useRouter } from "next/navigation";
import { useQueryState } from "nuqs";
import { useState,useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import CreateAssignmentStepOne from "./CreateAssignmentStepOne";
import CreateAssignmentStepTwo from "./CreateAssignmentStepTwo";
import ScheduleAssignment from "./ScheduleAssignment";
import { useMutation } from "@apollo/client";
import { TEACHER_UPDATE_CREATE_ASSESSMENT } from "@/hooks/graphql/mutations/teacher/teachings/mutation";
import { toast } from "sonner";
import { sub } from "date-fns";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";

export const AssignmentFormSchema = z.object({
  //   assessmentType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]), //remove from form during submission
  assigneeIds: z
    .array(
      z.object({
        id: z.string(),
        fullName: z.string(),
        classLevel: z.object({ className: z.string().nullish(), classArmName: z.string().nullish(),id:z.string() }).nullish(),
      }),
    )
    .optional(),
  classLevelIds: z.array(z.string()).optional(),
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

const AssignmentMain = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useQueryState("step", {
    defaultValue: "1",
  });

  const params = useParams<{subjectId:string,classsId:string}>();
  const [questionType, setQuestionType] = useState<"mcq" | "shortAnswer">("mcq");




  const form = useForm<AssignmentFormType>({
    defaultValues: {

      // assigneeIds: [],
      classLevelIds: [],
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
//  const assigneeIds = form.watch("assigneeIds") || [];
//  const classLevelIds = form.watch("classLevelIds") || [];




  console.log(form.formState.errors);

   const [createAssignment, { loading }] = useMutation(TEACHER_UPDATE_CREATE_ASSESSMENT, {
      onCompleted: (data) => {
        toast.success(data.teacher_createUpdateAssessment.message);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  
  // const studentIds=["0c31012a-bb60-42e6-a65b-f11cde5deea2"]
  // const classLevelIds=["ba924658-5bc2-4893-8799-567fb4d0b9f6"]

   const { setTerm, term } = useTermSession();
  
    const { terms:schoolTerm } = useTeacherTerms();
  
     useEffect(() => {
      if (schoolTerm && schoolTerm.length > 0) {
        const currentTerm = schoolTerm.find((term) => term.isActive);
  
        console.log(currentTerm)
        if (currentTerm) {
          setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
        }
      }
  
     
    }, [schoolTerm, setTerm]);
  

  async function submitAssignment(val: AssignmentFormType) {
    console.log(val);

    const studentIds = val?.assigneeIds?.map(item => item.id)

    await createAssignment({
          variables: {
            input: {
              assigneeIds: studentIds,
              classLevelIds:["7781946f-c536-4e8e-9371-9e58b986fccd"],
              dueDate: val.dueDate,
              isDraft: val.isDraft,
              name: val.name,
              notificationChannels: val.notificationChannels,
              points: Number(val.points),
              questions: val.questions,
              subjectId: params.subjectId,
              termId: term?.termId,
              type:"ASSIGNMENT",
            },
          },
        });
};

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
              <h2 className="text-lg font-bold">Create Assignments</h2>
            </div>
            {currentStep === "2" && (
              <div className="w-fit text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200">
                <div className="py-[15.5px] pl-4">
                  <ScheduleAssignment
                  // loading={loading}
                  />
                </div>
                <FormButton
                  isLoading={loading}
                  type="submit"
                  className="rounded-none p-1 py-[15.5px] bg-button font-medium text-sm text-white h-auto pr-4"
                >
                  Publish Assignment
                </FormButton>
              </div>
            )}
          </div>
          {currentStep === "1" && <CreateAssignmentStepOne setCurrentStep={setCurrentStep} />}

          {currentStep === "2" && <CreateAssignmentStepTwo setCurrentStep={setCurrentStep} />}
        </form>
      </FormProvider>
    </div>
  );
};

export default AssignmentMain;
