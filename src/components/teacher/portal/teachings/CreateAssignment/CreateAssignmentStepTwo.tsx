import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import { DocumentUpload, Record, RecordCircle } from "iconsax-react";
import React from "react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { Add } from "iconsax-react";
import { Badge } from "@/components/ui/badge";

const QuestionSchema = z.object({
  correctAnswer: z.object({
    id: z.string().optional(),
    text: z.string(),
  }),
  id: z.string().optional(),
  mediaType: z.enum(["AUDIO", "DOCUMENT", "IMAGE", "VIDEO"]).optional(),
  mediaUrl: z.string().optional(),
  name: z.string(),
  options: z
    .array(
      z.object({
        id: z.string().optional(),
        text: z.string(),
      }),
    )
    .nonempty(),
  orderIndex: z.number(),
  questionType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]).default("MULTIPLE_CHOICE"),
});

const FormSchema = z.object({
  questions: z.array(QuestionSchema).nonempty(),
});

export type FormType = z.infer<typeof FormSchema>;

interface SectionProps {
  index: number;
  control: Control<FormType>;
  form: ReturnType<typeof useForm<FormType>>;
}

const FormSection = React.memo(({ control, index, form }: SectionProps) => {
  const { append, fields, remove } = useFieldArray({
    name: `questions.${index}.options`,
    control: form.control,
  });

  const correctAnswerId = form.watch(
    `questions.${index}.correctAnswer.id` as const
  );
  return (
    <section className="mt-2">
      <main className="grid grid-cols-2 gap-4">
      {fields.map((field, optIdx) => {
        const textPath = `questions.${index}.options.${optIdx}.text` as const;
        const isSelected = field.id === correctAnswerId;

      
        return (
          
            <div key={field.id} className="flex flex-col gap-2">
              <InputField type="text" name={textPath} label={`Option ${optIdx + 1}`} control={control} />
              <p className="flex items-center gap-4">
                {isSelected ? <RecordCircle size={16} color="#094989" /> : <Record onClick={()=> {
                  const currentText = form.getValues(textPath)
                  form.setValue(
                    `questions.${index}.correctAnswer`,
                    { id: field.id, text: currentText },
                    { shouldValidate: true, shouldDirty: true }
                  );
                }} size={16} color={"#292D32"} />}
                <span className="inline-block font-normal text-xs text-black">Mark as correct answer</span>
              </p> 
            </div>
          
        );
      })}
      </main>
     <Button type="button" onClick={() =>
          append({
            id: `${fields.length + 1}`,
            text: "",
          })
        } className="flex items-center px-0 bg-background hover:bg-background hover:text-primary/90 mt-2">
       <Add size={24} color="#094989" />
       <span className="font-medium text-primary-blue-300 text-sm">Add more options</span>
     </Button>
    </section>
  );
});

FormSection.displayName = "FormSection";

interface CreateAssignmentStepTwoProp {
  onSubmit: (data: FormType) => void;
  questionType: "mcq" | "shortAnswer";
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}

const CreateAssignmentStepTwo = ({ questionType, setCurrentStep, onSubmit }: CreateAssignmentStepTwoProp) => {
  const form = useForm<FormType>({
    defaultValues: {
      questions: [
        {
          correctAnswer: { id: "", text: "" },
          id: undefined,
          mediaType: undefined,
          mediaUrl: undefined,
          name: "",
          options: [
            { id: "1", text: "" },
            { id: "2", text: "" },
            { id: "3", text: "" },
            { id: "4", text: "" },
          ],
          orderIndex: 0,
          questionType: "MULTIPLE_CHOICE",
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });

  const { append, fields, remove } = useFieldArray({
    name: "questions",
    control: form.control,
  });

  return (
    <div className="flex gap-4">
      <section className={`px-4 bg-background rounded-lg w-full py-8`}>
        <div className="">
          <header className="space-y-4">
            <div className="space-y-2">
              <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Select assessment type</label>
              <div className="flex gap-2">
                {[
                  {
                    type: "shortAnswer",
                    icon: "📄",
                    label: "Short answer",
                  },
                  {
                    type: "mcq",
                    icon: "🎛️",
                    label: "MCQ",
                  },
                ].map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                      questionType !== item.type
                        ? "bg-white text-[#566676] border-[#CDDBEA] shadow-sm" // Inactive style (using gray as per image)
                        : "bg-[#F48C0633] text-[#F48C06] border-[#F48C06]" // Active style (orange) - adjusted opacity
                    }`}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <Separator />
          </header>
          <main>
            <header className="flex items-center gap-2 mt-4">
              <h2 className="font-semibold text-black text-sm">Question</h2>
              <Button className="flex items-center gap-2 bg-background  border border-grey-400 h-8 px-2 rounded-full">
                <DocumentUpload size={16} color="#8999A9" />
                <span className="inline-block text-grey-500 text-xs">Add media</span>
              </Button>
            </header>
            <div className="">
              <Form {...form}>
                <form id="createAssignment" onSubmit={form.handleSubmit(onSubmit)} className="mt-8">
                  {fields?.map((field, index) => (
                    <React.Fragment key={field.id}>
                      <InputField
                        type="text"
                        control={form.control}
                        name={`questions.${index}.name`}
                        label="Assessment Question"
                      />
                      <FormSection key={field.id} index={index} control={form.control} form={form} />
                    </React.Fragment>
                  ))}
                  <Badge
                        onClick={() =>
                          append({
                            correctAnswer: { id: `${fields.length + 1}`, text: "" },
                            id: `new-q-${fields.length + 1}`,
                            mediaType: undefined,
                            mediaUrl: undefined,
                            name: "",
                            options: [
                              { id: "1", text: "" },
                              { id: "2", text: "" },
                              { id: "3", text: "" },
                              { id: "4", text: "" },
                            ],
                            orderIndex: fields.length,
                            questionType: questionType === "mcq" ? "MULTIPLE_CHOICE" : "SHORT_ANSWER",
                          })
                        }
                        className="flex items-center gap-2 cursor-pointer text-foreground group bg-background rounded-[5px] border border-primary-blue-300 px-4 py-2 w-[145px] ml-auto whitespace-nowrap"
                      >
                        <Add size={16} color="#094989" />
                        <span className="inline-block  group-hover:text-white font-medium text-xs text-primary-blue-300">Add Question</span>
                      </Badge>
                </form>
              </Form>
            </div>
          </main>
        </div>
      </section>
      {/* Where to see active questions */}
      <section className={`p-4 bg-background rounded-lg w-full`}></section>
    </div>
  );
};

export default CreateAssignmentStepTwo;
