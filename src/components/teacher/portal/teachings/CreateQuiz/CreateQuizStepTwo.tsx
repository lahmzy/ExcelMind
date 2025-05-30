"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, CloseCircle, Note, TaskSquare, Trash } from "iconsax-react";
import { Dispatch, SetStateAction, useState } from "react";
import { useFieldArray, useFormContext, useForm } from "react-hook-form";
import { QuizFormType } from "./QuizMain";
import { v4 as uuidv4 } from "uuid";
import InputField from "@/components/form/InputField";
import { Separator } from "@/components/ui/separator";
import { Form } from "@/components/ui/form";
import QuestionFile from "./QuestionFile";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

// Define a QuestionForm schema similar to the Assignment implementation
const QuestionForm = z.object({
  correctAnswer: z
    .object({
      id: z.string(),
      text: z.string(),
    })
    .nullish(),
  mediaType: z.enum(["AUDIO", "DOCUMENT", "IMAGE", "VIDEO"]).nullish(),
  mediaUrl: z.string().nullish(),
  medialFile: z.instanceof(File).nullish(),
  question: z.string().min(1, "Question is required"),
  questionType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]),
  options: z
    .array(
      z.object({
        id: z.string(),
        text: z.string(),
      }),
    )
    .optional(),
});

export type QuizQuestionFormType = z.infer<typeof QuestionForm>;

const CreateQuizStepTwo = ({ setCurrentStep }: { setCurrentStep: Dispatch<SetStateAction<string>> }) => {
  const form = useFormContext<QuizFormType>();
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  
  // Use a separate form for the active question editing
  const questionForm = useForm<QuizQuestionFormType>({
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

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  // Watch values from the question form
  const questionMedia = questionForm.watch("mediaUrl");
  const questionMediaType = questionForm.watch("mediaType");
  const questionSelector = questionForm.watch("questionType");
  
  // Options field array for the question form
  const { fields: optionFields, append: appendOption, remove: removeOption } = useFieldArray<QuizQuestionFormType>({
    control: questionForm.control,
    name: "options",
  });

  // Function to add a new question to the main form
  function addQuestion() {
    // Get current question form values
    const currentQuestion = questionForm.getValues();
    
    // Add to the main form's questions array
    append({
      name: currentQuestion.question,
      questionType: currentQuestion.questionType,
      options: currentQuestion.options || undefined,
      correctAnswer: currentQuestion.correctAnswer,
      mediaType: currentQuestion.mediaType,
      medialUrl: currentQuestion.mediaUrl,
      medialFile: currentQuestion.medialFile,
    });
    
    // Reset the question form
    questionForm.reset({
      correctAnswer: {
        id: "",
        text: "",
      },
      question: "",
      options: [{ id: uuidv4(), text: "" }],
      questionType: "MULTIPLE_CHOICE",
    });
    
    // Select the newly added question
    setSelectedQuestion(fields.length);
  }

  // Function to load a question into the editor
  function loadQuestion(index: number) {
    setSelectedQuestion(index);
    const question = form.getValues(`questions.${index}`);
    
    // Map from the main form structure to the question form structure
    questionForm.reset({
      question: question.name,
      questionType: question.questionType,
      options: question.options || [{ id: uuidv4(), text: "" }],
      correctAnswer: question.correctAnswer,
      mediaType: question.mediaType || null,
      mediaUrl: question.medialUrl || null,
      medialFile: question.medialFile || null,
    });
  }

  // Function to save the current edit back to the main form
  function saveQuestionEdit() {
    const currentQuestion = questionForm.getValues();
    
    form.setValue(`questions.${selectedQuestion}`, {
      name: currentQuestion.question,
      questionType: currentQuestion.questionType,
      options: currentQuestion.options === null ? undefined : currentQuestion.options,
      correctAnswer: currentQuestion.correctAnswer,
      mediaType: currentQuestion.mediaType,
      medialUrl: currentQuestion.mediaUrl,
      medialFile: currentQuestion.medialFile,
    });
  }

  // Load the selected question when it changes
  useState(() => {
    if (fields.length > 0) {
      loadQuestion(selectedQuestion);
    }
  });

  return (
    <div className="flex gap-4">
      {/* Left sidebar with question list */}
      <div className="p-6 bg-background rounded-lg w-[256px] flex flex-col gap-6">
        <div className="">
          <h2 className="text-sm font-semibold text-black">Questions</h2>
          <p className="font-normal text-xs text-[#6B7280]">Start adding questions to the Quiz</p>
        </div>
        <div className="space-y-2 max-h-[380px] overflow-y-auto">
          {fields.map((item, index) => {
            return (
              <div
                key={item.id}
                onClick={() => loadQuestion(index)}
                className={`p-[10px] min-h-[75px] ${selectedQuestion === index ? "bg-primary-blue-300 text-white" : "bg-[#F9FAFB] text-black"} rounded-[5px] cursor-pointer`}
              >
                <div className="flex items-start gap-2 w-full">
                  <p className={`font-semibold text-base ${selectedQuestion === index ? "text-white" : "text-black"}`}>
                    {index + 1}
                  </p>
                  <div className="flex-1">
                    <p className={`font-normal text-xs ${selectedQuestion === index ? "text-white" : "text-[#4B5563]"}`}>
                      {item.name || "Untitled Question"}
                    </p>
                  </div>
                  {fields.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        remove(index);
                        if (selectedQuestion === index) {
                          setSelectedQuestion(Math.max(0, index - 1));
                        }
                      }}
                      className="h-4 w-4 p-0"
                    >
                      <Trash size={16} className={`${selectedQuestion === index ? "text-white" : "text-black"}`} />
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <Button onClick={addQuestion} className="w-full bg-primary-blue-300 text-white">
          Add Question
        </Button>
        <Button
          type="button"
          onClick={() => setCurrentStep("1")}
          className="w-full bg-transparent text-black border border-primary-blue-300"
        >
          Back to Basic Info
        </Button>
      </div>

      {/* Right side question editor - styled like the Assignment UI */}
      <main className={`p-6 px-[29px] bg-background rounded-lg w-full`}>
        <div className="">
          <Form {...questionForm}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Select question type</label>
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
                          item.type as "MULTIPLE_CHOICE" | "SHORT_ANSWER",
                        );
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                        questionSelector !== item.type
                          ? "bg-white text-[#566676] border-[#CDDBEA] shadow-sm"
                          : "bg-[#F48C0633] text-[#F48C06] border-[#F48C06]"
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
                        variant="ghost"
                        className="absolute -right-2 -top-2 p-0 h-4 w-4 rounded-full bg-white text-red-500 flex items-center justify-center"
                      >
                        <CloseCircle size={16} />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between rounded-md bg-gray-100 p-2">
                      <span className="text-sm">{questionMediaType} attached</span>
                      <Button
                        onClick={() => {
                          questionForm.setValue("mediaUrl", "");
                          questionForm.setValue("medialFile", null);
                          questionForm.setValue("mediaType", undefined);
                        }}
                        variant="ghost"
                        className="p-0 h-4 w-4 rounded-full text-red-500 flex items-center justify-center"
                      >
                        <CloseCircle size={16} />
                      </Button>
                    </div>
                  )
                ) : null}

                <InputField
                  control={questionForm.control}
                  name="question"
                  placeholder="Enter your question"
                  className="w-full"
                />

                {questionSelector === "MULTIPLE_CHOICE" && (
                  <div className="space-y-3">
                    <Label className="font-medium text-sm text-gray-700">Options</Label>
                    {optionFields.map((field, index) => {
                      const isCorrect = questionForm.watch('correctAnswer.id') === field.id;
                      return (
                        <div key={field.id} className="flex items-center gap-2">
                          <InputField
                            control={questionForm.control}
                            name={`options.${index}.text`}
                            placeholder={`Option ${index + 1}`}
                            className="flex-1"
                          />
                          <Button
                            type="button"
                            variant={isCorrect ? "default" : "outline"}
                            onClick={() => {
                              questionForm.setValue('correctAnswer', field);
                            }}
                            className={`min-w-[100px] ${isCorrect ? "bg-green-600" : ""}`}
                          >
                            {isCorrect ? "Correct" : "Mark Correct"}
                          </Button>
                          {optionFields.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              onClick={() => removeOption(index)}
                              className="px-2"
                            >
                              <Trash size={16} />
                            </Button>
                          )}
                        </div>
                      );
                    })}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => appendOption({ id: uuidv4(), text: "" })}
                      className="w-full mt-2"
                    >
                      Add Option
                    </Button>
                  </div>
                )}

                {questionSelector === "SHORT_ANSWER" && (
                  <div className="space-y-2">
                    <Label className="font-medium text-sm text-gray-700">Sample Answer (Optional)</Label>
                    <InputField
                      control={questionForm.control}
                      name="correctAnswer.text"
                      placeholder="Enter a sample answer"
                      className="w-full"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button
                  type="button"
                  onClick={() => {
                    // Reset the form to defaults
                    questionForm.reset({
                      correctAnswer: {
                        id: "",
                        text: "",
                      },
                      question: "",
                      options: [{ id: uuidv4(), text: "" }],
                      questionType: "MULTIPLE_CHOICE",
                    });
                  }}
                  variant="outline"
                  className="px-4"
                >
                  Reset
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    saveQuestionEdit();
                    // Display success message
                    if (fields[selectedQuestion]) {
                      toast.success("Question updated");
                    }
                  }}
                  className="px-4 bg-primary-blue-300 text-white"
                >
                  Save Question
                </Button>
              </div>
            </div>
          </Form>
        </div>
      </main>
    </div>
  );
};

export default CreateQuizStepTwo;
