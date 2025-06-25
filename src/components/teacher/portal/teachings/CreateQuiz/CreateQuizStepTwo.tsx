import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, CloseCircle, Note, TaskSquare, Trash } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";

import React from "react";
import { useFieldArray, useForm, useFormContext } from "react-hook-form";
import { z } from "zod";
import { AssignmentFormType } from "../CreateAssignment/AssignmentMain";
import QuestionFile from "../CreateAssignment/QuestionFile";

const QuestionForm = z.object({
  correctAnswer: z
    .object({
      id: z.string(),
      text: z.string(),
    })
    .nullish(),
  mediaType: z.enum(["AUDIO", "DOCUMENT", "IMAGE", "VIDEO"]).optional(),
  mediaUrl: z.string().optional(),
  medialFile: typeof window === "undefined" ? z.any() : z.instanceof(File).nullish(),
  question: z.string().min(1, "Question is required"),
  questionType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]),
  options: z
    .array(
      z.object({
        id: z.string(),
        text: z.string(),
      }),
    )
    .nullish(),
});

export type QuestionFormType = z.infer<typeof QuestionForm>;

const CreateAssignmentStepTwo = ({ setCurrentStep }: { setCurrentStep: React.Dispatch<React.SetStateAction<string>> }) => {
  const form = useFormContext<AssignmentFormType>();

  const { fields: mainFields, append: addToQuestionsList } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const totalPoints = form.watch("points");
  const assessmentName = form.watch("name");
  const dueDate = form.watch("dueDate");
  //  const assigneeIds = form.watch("assigneeIds") || [];
  const classArmIds = form.watch("classArmIds") || [];

  const questionForm = useForm<QuestionFormType>({
    defaultValues: {
      correctAnswer: {
        id: "",
        text: "",
      },
      question: "",
      options: [{ id: uuidv4(), text: "" }],
      questionType: "MULTIPLE_CHOICE",
    },
    resolver: zodResolver(QuestionForm),
  });

  const questionMedia = questionForm.watch("mediaUrl");
  const questionMediaType = questionForm.watch("mediaType");

  const { fields, append, remove } = useFieldArray<QuestionFormType>({
    control: questionForm.control,
    name: "options",
  });

  const questionSelector = questionForm.watch("questionType");

  // console.log(assessmentName,dueDate,totalPoints,assigneeIds,classLevelIds)
  // console.log(questionForm.getValues(), { mainFields });

  return (
    <div className="flex gap-4">
      <main className={`p-6 px-[29px] bg-background rounded-lg w-full`}>
        <div className="">
          <div className="">
            <Form {...questionForm}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Select assessment type</label>
                  <div className="flex gap-2">
                    {[
                      {
                        type: "SHORT_ANSWER",
                        icon: Note,
                        label: "Short answer",
                      },
                      {
                        type: "MULTIPLE_CHOICE",
                        icon: TaskSquare,
                        label: "MCQ",
                      },
                    ].map((item) => (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => {
                          questionForm.setValue(
                            "questionType",
                            item.type as "ESSAY" | "MIXED" | "MULTIPLE_CHOICE" | "SHORT_ANSWER",
                          );
                        }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                          questionSelector !== item.type
                            ? "bg-white text-[#566676] border-[#CDDBEA] shadow-sm" // Inactive style (using gray as per image)
                            : "bg-[#F48C0633] text-[#F48C06] border-[#F48C06]" // Active style (orange) - adjusted opacity
                        }`}
                      >
                        <item.icon size={16} color={questionSelector === item.type ? "#F48C06" : "#CDDBEA"} />
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
                <Separator />
                <div className="flex gap-4 items-center mb-3">
                  <h2 className="font-semibold text-sm text-[#000]">Question</h2>
                  <QuestionFile form={questionForm} />
                </div>
                <div className="space-y-3">
                  {questionMedia ? (
                    questionMediaType === "IMAGE" ? (
                      <div className="relative">
                        <Image
                          src={questionMedia}
                          width={238}
                          height={146}
                          className="rounded-lg w-[238px] h-[146px] object-contain"
                          alt="question preview image"
                        />
                        <Button
                          onClick={() => {
                            questionForm.setValue("mediaUrl", "");
                            questionForm.setValue("medialFile", null);
                            questionForm.setValue("mediaType", undefined);
                          }}
                          className="p-0 h-0 shadow-none outline-none absolute top-2 right-2"
                        >
                          <CloseCircle size={16} color="#000" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex">
                        <p className="max-w-[238px] line-clamp-1">{questionMedia}</p>
                        <Button className="p-0 h-0 shadow-none outline-none">
                          <CloseCircle size={16} color="#000" />
                        </Button>
                      </div>
                    )
                  ) : null}
                  <InputField
                    control={questionForm.control}
                    name="question"
                    label="Assessment question"
                    placeholder="E.g. List 3 characteristics of living things"
                  />
                  {questionSelector === "MULTIPLE_CHOICE" && (
                    <div className="grid grid-cols-2 gap-x-3 gap-y-6">
                      {fields.map((field, index) => {
                        const allOptions = questionForm.getValues("options");
                        const thisOption = allOptions?.[index];

                        return (
                          <div className="flex items-center" key={field.id}>
                            <div className="flex flex-col gap-2 ">
                              <InputField
                                control={questionForm.control}
                                name={`options.${index}.text`}
                                label={`Option ${index + 1}`}
                                placeholder="E.g. Option"
                              />
                              <Label className="flex text-xs text-[#000] gap-2 items-center">
                                <Input
                                  type="radio"
                                  onChange={(e) => {
                                    questionForm.setValue("correctAnswer", {
                                      id: thisOption?.id || "",
                                      text: thisOption?.text || "",
                                    });
                                  }}
                                  // checked={questionForm.watch(`options.${index}.id`) === questionForm.watch("correctAnswer")?.id}
                                  className="size-3"
                                  name="correctAnswer"
                                  id={`option${index + 1}`}
                                />
                                <span className="">Mark as correct answer</span>
                              </Label>
                            </div>
                            {fields.length > 1 && (
                              <Trash
                                size={16}
                                color="#F48C06"
                                className="cursor-pointer"
                                onClick={() => {
                                  remove(index);
                                }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                {questionSelector === "MULTIPLE_CHOICE" && (
                  <div className="mt-6">
                    <Button
                      type="button"
                      className="p-0 text-primary-blue-300 h-auto"
                      variant="link"
                      onClick={() =>
                        append({
                          id: uuidv4(),
                          text: "",
                        })
                      }
                    >
                      <Add size={16} color="#094989" /> Add more options
                    </Button>
                  </div>
                )}
                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={() => {
                      // append to main form
                      addToQuestionsList({
                        name: questionForm.getValues("question"),
                        ...(questionForm.getValues("options") && { options: questionForm.getValues("options") }),
                        orderIndex: mainFields.length,
                        questionType: questionForm.getValues("questionType"),
                        ...(questionForm.getValues("mediaUrl") && { medialUrl: questionForm.getValues("mediaUrl") }),
                        ...(questionForm.getValues("mediaType") && { mediaType: questionForm.getValues("mediaType") }),
                        ...(questionForm.getValues("correctAnswer") && {
                          correctAnswer: questionForm.getValues("correctAnswer"),
                        }),
                      });
                      questionForm.reset({
                        question: "",
                        medialFile: null,
                        mediaType: undefined,
                        mediaUrl: "",
                        options: [{ id: uuidv4(), text: "" }],
                        questionType: "MULTIPLE_CHOICE",
                      });
                    }}
                    className="text-primary-blue-300 h-auto py-2.5 px-4 border-[0.5px] border-primary-blue-300 rounded-[5px] bg-transparent"
                  >
                    <Add size={16} color="#094989" /> Add question
                  </Button>
                </div>
              </div>
            </Form>
          </div>
        </div>
      </main>

      <aside className={`p-6 px-[29px] bg-background rounded-lg w-full`}>
        <div className="mb-6">
          <div className="grid grid-cols-2 gap-y-[6px]">
            <p role="key" className="text-sm text-black">
              Assessment name:
            </p>
            <p role="value" className="font-medium text-sm text-[#000]">
              {assessmentName || ""}
            </p>
            <p role="key" className="text-sm text-black">
              Due date:
            </p>
            <p role="value" className="font-medium text-sm text-[#000]">
              {dueDate ? moment(dueDate).format("D MMM, YYYY hh:mm A") : ""}
            </p>
            <p role="key" className="text-sm text-black">
              Number of question:
            </p>
            <p role="value" className="font-medium text-sm text-[#000]">
              {mainFields?.length || 0}
            </p>
            <p role="key" className="text-sm text-black">
              Total points:
            </p>
            <p role="value" className="font-medium text-sm text-[#000]">
              {totalPoints || 0}
            </p>
          </div>
        </div>
        <div>
          {mainFields?.length > 0 ? (
            mainFields?.map((item, index) => (
              <React.Fragment key={index}>
                {item.medialUrl ? (
                  item.mediaType === "IMAGE" ? (
                    <div className="relative">
                      <Image
                        src={item.medialUrl}
                        width={238}
                        height={146}
                        className="rounded-lg w-[238px] h-[146px] object-contain"
                        alt="question preview image"
                      />
                      <Button
                        onClick={() => {
                          form.setValue(`questions.${index}.mediaType`, undefined);
                          form.setValue(`questions.${index}.medialUrl`, "");
                        }}
                        className="p-0 h-0 shadow-none outline-none absolute top-2 right-2"
                      >
                        <CloseCircle size={16} color="#000" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex">
                      <p className="max-w-[238px] line-clamp-1">{questionMedia}</p>
                      <Button className="p-0 h-0 shadow-none outline-none">
                        <CloseCircle size={16} color="#000" />
                      </Button>
                    </div>
                  )
                ) : null}
                <div key={index} className="flex gap-3 border-t py-4 border-grey-200">
                  <p>{`${index + 1}.`}</p>
                  <div className="flex-1">
                    <p className="font-medium text-base text-black mb-3">{item.name}</p>
                    <ol className="list-inside space-y-2 mb-4" style={{ listStyle: "" }} type="A">
                      {item?.options?.map((option, i) => (
                        <li className="text-sm text-black" key={i}>
                          {option.text}
                        </li>
                      ))}
                    </ol>
                    <div className="flex w-full gap-4 justify-between items-center">
                      {item.questionType === "MULTIPLE_CHOICE" && (
                        <p className="flex gap-1">
                          <span className="text-sm text-grey-500">Correct answer:</span>
                          <span className="font-semibold text-sm text-black">{item?.correctAnswer?.text || ""}</span>
                        </p>
                      )}
                      <p>{Math.round(Number(totalPoints) / mainFields.length)} points</p>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))
          ) : (
            <div className="h-[182px] grid place-items-center">
              <p className="text-center italic text-sm text-grey-500">Your questions will appear here</p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default CreateAssignmentStepTwo;
