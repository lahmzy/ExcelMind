import React, { useState } from "react";
import { useFieldArray, useForm, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import moment from "moment";
import Image from "next/image";
import { Add, CloseCircle, Note, TaskSquare, Trash } from "iconsax-react";
import { toast } from "sonner";

import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import { AssignmentFormType } from "../CreateAssignment/AssignmentMain";
import QuestionFile from "../CreateAssignment/QuestionFile";
import { QuestionForm, QuestionFormType } from "@/types/forms/questionForm";

const CreateQuizStepTwo = ({
  setCurrentStep,
}: {
  setCurrentStep: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const form = useFormContext<AssignmentFormType>();
   const [lastQuestionType, setLastQuestionType] = useState<"MULTIPLE_CHOICE" | "SHORT_ANSWER" | "MIXED" | "ESSAY">("MULTIPLE_CHOICE");

  // main questions array
  const { fields: mainFields, append: addToQuestionsList, remove: removeQuestion,  update: updateMainQuestion  } =
    useFieldArray({
      control: form.control,
      name: "questions",
    });

  const totalPoints = form.watch("points");
  const assessmentName = form.watch("name");
  const dueDate = form.watch("dueDate");

  // track which question is being edited (null = adding new)
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // mini-form to build a single question
  const questionForm = useForm<QuestionFormType>({
    defaultValues: {
      question: "",
      questionType: "MULTIPLE_CHOICE",
      options: [{ id: uuidv4(), text: "" }],
      correctAnswer: { id: "", text: "" },
      mediaUrl: "",
      mediaType: undefined,
    },
    resolver: zodResolver(QuestionForm),
  });

  const questionMedia = questionForm.watch("mediaUrl");
  const questionMediaType = questionForm.watch("mediaType");
  const questionType = questionForm.watch("questionType");


 console.log(questionMedia)
  // options for MCQ
  const {
    fields: optionFields,
    append: appendOption,
    remove: removeOption,
      update: updateOption,
  } = useFieldArray<QuestionFormType>({
    control: questionForm.control,
    name: "options",
  });

  // Save or add handler
  const handleSaveQuestion = () => {
    const data = questionForm.getValues();
    

    // validate question text
    if (!data.question.trim()) {
      toast.error("Please enter a question");
      return;
    }

    // MCQ validations
    if (data.questionType === "MULTIPLE_CHOICE") {
      if (!data?.correctAnswer?.text.trim()) {
        toast.error("Please select a correct answer");
        return;
      }
      if (data?.options?.some((o) => !o.text.trim())) {
        toast.error("Please fill all options");
        return;
      }
    }

    const payload = {
      name: data.question,
      questionType: data.questionType,
      options: data.options,
      correctAnswer: data.correctAnswer,
      orderIndex: editingIndex ?? mainFields.length,
      mediaType: data.mediaType,
      medialUrl: data.mediaUrl,
    };

    if (editingIndex !== null) {
      // overwrite existing question
      updateMainQuestion(editingIndex, payload as any)
      toast.success("Question updated!");
    } else {
      // append new question
      addToQuestionsList(payload as any);
      toast.success("Question added!");
        setLastQuestionType(data?.questionType);
    }

    // reset form & exit edit mode
    setEditingIndex(null);
    questionForm.reset({
      question: "",
      questionType:lastQuestionType,
      options: [{ id: uuidv4(), text: "" }],
      correctAnswer: { id: "", text: "" },
      mediaUrl: "",
      mediaType: undefined,
    });
  };

  return (
    <div className="flex gap-4">
      {/* Left pane: question builder */}
      <main className="p-6 px-[29px] bg-background rounded-lg w-full">
        <Form {...questionForm}>
          <div className="space-y-4">
            {/* Type selector */}
            <div className="space-y-2">
              <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">
                Select assessment type
              </label>
              <div className="flex gap-2">
                {[
                  { type: "SHORT_ANSWER", icon: Note, label: "Short answer" },
                  { type: "MULTIPLE_CHOICE", icon: TaskSquare, label: "MCQ" },
                ].map((opt) => (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => {
                      questionForm.setValue("questionType", opt.type as any);
                      questionForm.setValue("correctAnswer", { id: "", text: "" });
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                      questionType !== opt.type
                        ? "bg-white text-[#566676] border-[#CDDBEA] shadow-sm"
                        : "bg-[#F48C0633] text-[#F48C06] border-[#F48C06]"
                    }`}
                  >
                    <opt.icon
                      size={16}
                      color={questionType === opt.type ? "#F48C06" : "#CDDBEA"}
                    />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            {/* File / media control */}
            <div className="flex gap-4 items-center mb-3">
              <h2 className="font-semibold text-sm text-[#000]">Question</h2>
              <QuestionFile form={questionForm} />
            </div>

            {/* Media preview */}
            {questionMedia && (
              <div className="relative">
                {questionMediaType === "IMAGE" ? (
                  <Image
                    src={questionMedia}
                    width={238}
                    height={146}
                    className="rounded-lg w-[238px] h-[146px] object-contain"
                    alt="preview"
                  />
                ) : (
                  <p className="max-w-[238px] line-clamp-1">{questionMedia}</p>
                )}
                <Button
                  onClick={() => {
                    questionForm.setValue("mediaUrl", "");
                    questionForm.setValue("mediaType", undefined);
                    questionForm.setValue("medialFile", undefined)
                  }}
                  className="p-0 bg-transparent hover:bg-transparent shadow-none outline-none absolute -top-4 right-2"
                >
                  <CloseCircle size={16} color="#000" />
                </Button>
              </div>
            )}

            {/* Question text */}
            <InputField
              control={questionForm.control}
              name="question"
              label="Assessment question"
              placeholder="E.g. List 3 characteristics of living things"
            />

            {/* MCQ options */}
            {questionType === "MULTIPLE_CHOICE" && (
              <>
              <div className="grid grid-cols-2 gap-x-3 gap-y-6">
                {optionFields.map((opt, i) => {
                  const ca = questionForm.watch("correctAnswer");
                  const thisOpt = questionForm.watch(`options.${i}`);
                  return (
                    <div className="flex items-center" key={opt.id}>
                      <div className="flex flex-col gap-2">
                        <InputField
                          control={questionForm.control}
                          name={`options.${i}.text`}
                          label={`Option ${i + 1}`}
                          placeholder="E.g. Option"
                        />
                        <Label className="flex text-xs text-[#000] gap-2 items-center">
                          <Input
                            type="radio"
                            name="correctAnswer"
                            id={`opt${i}`}
                            checked={ca?.id === thisOpt.id}
                            onChange={() =>
                              questionForm.setValue("correctAnswer", {
                                id: thisOpt.id,
                                text: thisOpt.text,
                              })
                            }
                            className="size-3"
                          />
                          <span>Mark as correct answer</span>
                        </Label>
                      </div>
                      {optionFields.length > 1 && (
                        <Trash
                          size={16}
                          color="#F48C06"
                          className="cursor-pointer"
                          onClick={() => removeOption(i)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
               <Button
                  type="button"
                  className="p-0 text-primary-blue-300 h-auto"
                  variant="link"
                  onClick={() => appendOption({ id: uuidv4(), text: "" })}
                >
                  <Add size={16} color="#094989" /> Add more options
                </Button></>
            )}

            {/* Save/Add button */}
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={handleSaveQuestion}
                className="text-primary-blue-300 h-auto py-2.5 px-4 border-[0.5px] border-primary-blue-300 rounded-[5px] bg-transparent"
              >
                <Add size={16} color="#094989" />{" "}
                {editingIndex !== null ? "Save changes" : "Add question"}
              </Button>
            </div>
          </div>
        </Form>
      </main>

      {/* Right pane: list of added questions */}
      <aside className="p-6 px-[29px] bg-background rounded-lg w-full">
        <div className="mb-6 grid grid-cols-2 gap-y-[6px]">
          <p className="text-sm text-black">Assessment name:</p>
          <p className="font-medium text-sm text-[#000]">{assessmentName}</p>
          <p className="text-sm text-black">Due date:</p>
          <p className="font-medium text-sm text-[#000]">
            {dueDate ? moment(dueDate).format("D MMM, YYYY hh:mm A") : ""}
          </p>
          <p className="text-sm text-black">Number of questions:</p>
          <p className="font-medium text-sm text-[#000]">{mainFields.length}</p>
          <p className="text-sm text-black">Total points:</p>
          <p className="font-medium text-sm text-[#000]">{totalPoints}</p>
        </div>

        <div>
          {mainFields.length > 0 ? (
            mainFields.map((item, index) => (
              <React.Fragment key={index}>
                {/* media preview */}
                {item.medialUrl && (
                  <div className="relative mb-2">
                    {item.mediaType === "IMAGE" ? (
                      <Image
                        src={item.medialUrl}
                        width={238}
                        height={146}
                        className="rounded-lg w-[238px] h-[146px] object-contain"
                        alt="question media"
                      />
                    ) : (
                      <p className="max-w-[238px] line-clamp-1">
                        {item.medialUrl}
                      </p>
                    )}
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
                )}

                <div className="flex gap-3 border-t py-4 border-grey-200">
                  <p>{`${index + 1}.`}</p>
                  <div className="flex-1">
                    <p className="font-medium text-base text-black mb-3">
                      {item.name}
                    </p>
                    {item.options && (
                      <ol
                        className="list-inside space-y-2 mb-4"
                        type="A"
                        style={{ listStyle: "" }}
                      >
                        {item.options.map((opt, i) => (
                          <li className="text-sm text-black" key={i}>
                            {opt.text}
                          </li>
                        ))}
                      </ol>
                    )}
                    <div className="flex w-full gap-4 justify-between items-center">
                      {item.questionType === "MULTIPLE_CHOICE" && (
                        <p className="flex gap-1">
                          <span className="text-sm text-grey-500">
                            Correct answer:
                          </span>
                          <span className="font-semibold text-sm text-black">
                            {item.correctAnswer?.text}
                          </span>
                        </p>
                      )}
                      <p className="ml-auto">
                        {Math.round(Number(totalPoints) / mainFields.length)} points
                      </p>
                    </div>
                  </div>

                  {/* Edit & Delete buttons */}
                  <div className="flex flex-col items-end gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      type="button"
                      onClick={() => {
                        setEditingIndex(index);
                        questionForm.setValue("question", item.name);
                        questionForm.setValue("questionType", item.questionType);

                        if (item.options) {
                          questionForm.setValue("options", item.options);
                          questionForm.setValue(
                            "correctAnswer",
                            item.correctAnswer || { id: "", text: "" }
                          );
                        }
                        if (item.mediaType) {
                          questionForm.setValue("mediaType", item.mediaType);
                          questionForm.setValue(
                            "mediaUrl",
                            item.medialUrl || ""
                          );
                        }
                      }}
                    >
                      Edit
                    </Button>

                    <Trash
                      size={20}
                      className="cursor-pointer"
                      onClick={() => removeQuestion(index)}
                    />
                  </div>
                </div>
              </React.Fragment>
            ))
          ) : (
            <div className="h-[182px] grid place-items-center">
              <p className="text-center italic text-sm text-grey-500">
                Your questions will appear here
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default CreateQuizStepTwo;
