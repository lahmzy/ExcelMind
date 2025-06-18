"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import InputField from "./InputField";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { v4 as uuidv4 } from "uuid";
import { Trash } from "lucide-react";
import { AssignmentFormType } from "../teacher/portal/teachings/CreateQuiz/QuizMain";
import QuestionFile from "../teacher/portal/teachings/CreateAssignment/QuestionFile";

interface QuestionBoxProps {
  questionIndex: number;
}

const QuestionBox = ({ questionIndex }: QuestionBoxProps) => {
  const form = useFormContext<AssignmentFormType>();
  const questionType = form.watch(`questions.${questionIndex}.questionType`);
  const mediaUrl = form.watch(`questions.${questionIndex}.medialUrl`);
  
  // For managing options in multiple choice questions
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `questions.${questionIndex}.options`,
  });
  
  // Add a new option to the multiple choice question
  const addOption = () => {
    append({ id: uuidv4(), text: "" });
  };
  
  // Set the correct answer for multiple choice
  const setCorrectAnswer = (optionId: string, optionIndex: number) => {
    // Get the current option from the fields array
    const option = fields[optionIndex];
    if (!option) return;
    
    // Make sure to use the same object reference that's in the options array
    form.setValue(`questions.${questionIndex}.correctAnswer`, option);
  };
  
  // Handle question type change
  const handleQuestionTypeChange = (value: string) => {
    // Update the question type
    form.setValue(`questions.${questionIndex}.questionType`, value as "MULTIPLE_CHOICE" | "SHORT_ANSWER");
    
    // Clear options if changing to short answer
    if (value === "SHORT_ANSWER") {
      form.setValue(`questions.${questionIndex}.options`, []);
      form.setValue(`questions.${questionIndex}.correctAnswer`, null);
    } else if (value === "MULTIPLE_CHOICE" && (!fields || fields.length === 0)) {
      // Add at least one option if changing to multiple choice
      append({ id: uuidv4(), text: "" });
    }
  };
  
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor={`questions.${questionIndex}.name`} className="mb-2 block font-medium text-sm text-gray-700">
          Question Text
        </Label>
        <InputField
          control={form.control}
          name={`questions.${questionIndex}.name`}
          placeholder="Enter your question"
          className="w-full"
        />
      </div>
      
      <div>
        <Label htmlFor="questionType" className="mb-2 block font-medium text-sm text-gray-700">
          Question Type
        </Label>
        <Select
          value={questionType}
          onValueChange={handleQuestionTypeChange}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select question type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="MULTIPLE_CHOICE">Multiple Choice</SelectItem>
            <SelectItem value="SHORT_ANSWER">Short Answer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center">
        <Label className="block font-medium text-sm text-gray-700">Add Media</Label>
        <div className="ml-auto">
          <QuestionFile
            form={{
              ...form,
              // Adapt field paths for the specific question
              setValue: (field: any, value: any) => {
                if (field === 'mediaUrl') {
                  form.setValue(`questions.${questionIndex}.medialUrl`, value as string);
                } else if (field === 'mediaType') {
                  form.setValue(`questions.${questionIndex}.mediaType`, value as any);
                } else if (field === 'medialFile') {
                  form.setValue(`questions.${questionIndex}.medialFile`, value as File);
                } else {
                  form.setValue(field, value);
                }
              },
              watch: (field: any) => {
                if (field === 'medialFile') {
                  return form.watch(`questions.${questionIndex}.medialFile`);
                }
                return form.watch(field);
              }
            } as any}
          />
        </div>
      </div>

      {mediaUrl && (
        <div className="p-3 bg-gray-100 rounded-md">
          <p className="text-sm font-medium">Media attached to this question</p>
          <p className="text-xs text-gray-500 truncate">{mediaUrl}</p>
        </div>
      )}
      
      {questionType === "MULTIPLE_CHOICE" && (
        <div className="space-y-4">
          <Label className="block font-medium text-sm text-gray-700">Answer Options</Label>
          
          {fields.map((field, optionIndex) => {
            const isCorrect = form.watch(`questions.${questionIndex}.correctAnswer.id`) === field.id;
            return (
              <div key={field.id} className="flex items-center gap-2">
                <InputField
                  control={form.control}
                  name={`questions.${questionIndex}.options.${optionIndex}.text`}
                  placeholder={`Option ${optionIndex + 1}`}
                  className="flex-1"
                />
                
                <Button
                  type="button"
                  variant={isCorrect ? "default" : "outline"}
                  onClick={() => {
                    setCorrectAnswer(field.id, optionIndex);
                  }}
                  className={`min-w-[100px] ${isCorrect ? "bg-green-600" : ""}`}
                >
                  {isCorrect ? "Correct" : "Mark Correct"}
                </Button>
                
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => remove(optionIndex)}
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
            onClick={addOption}
            className="w-full mt-2"
          >
            Add Option
          </Button>
        </div>
      )}
      
      {questionType === "SHORT_ANSWER" && (
        <div className="space-y-2">
          <Label className="block font-medium text-sm text-gray-700">Sample Answer (Optional)</Label>
          <InputField
            control={form.control}
            name={`questions.${questionIndex}.correctAnswer.text`}
            placeholder="Enter a sample answer"
            className="w-full"
          />
        </div>
      )}
    </div>
  );
};

export default QuestionBox;
