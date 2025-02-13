import InputField from "@/components/form/InputField";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  assessmentTypes: z
    .array(
      z.object({
        type: z.string().min(2, "'Assessment Type' is required"),
        totalScore: z.string().min(1, "'Total Score' is required"),
        applicableClasses: z
          .string()
          .min(2, "'Applicable Classes' is required")
          .refine((val) => val.split(",").every((id) => id.trim().length > 0), "Invalid class IDs format"),
      }),
    )
    .min(1, "At least one assessment type is required"),
  gradingScales: z
    .array(
      z.object({
        grade: z.string().min(1, "'Grade' is required"),
        scoreRange: z.string().min(1, "'Score Range' is required"),
        remarks: z.string().min(2, "'Remarks' is required"),
      }),
    )
    .min(1, "At least one grading scale is required"),
  compulsorySubjects: z
    .array(
      z.object({
        subject: z.string().min(2, "'Subject' is required"),
        applicableClasses: z
          .string()
          .min(2, "'Applicable Classes' is required")
          .refine((val) => val.split(",").every((id) => id.trim().length > 0), "Invalid class IDs format"),
        passMark: z.string().min(1, "'Pass Mark' is required"),
      }),
    )
    .min(1, "At least one compulsory subject is required"),
});

type FormType = z.infer<typeof FormSchema>;

interface AssessmentFormProps {
  onSubmit: (data: FormType) => void;
}

const AssessmentForm = ({ onSubmit }: AssessmentFormProps) => {
  const form = useForm<FormType>({
    defaultValues: {
      assessmentTypes: [{ type: "", totalScore: "", applicableClasses: "" }],
      gradingScales: [{ grade: "", scoreRange: "", remarks: "" }],
      compulsorySubjects: [{ subject: "", applicableClasses: "", passMark: "" }],
    },
    resolver: zodResolver(FormSchema),
  });

  const {
    fields: assessmentFields,
    append: appendAssessment,
    remove: removeAssessment,
  } = useFieldArray({
    control: form.control,
    name: "assessmentTypes",
  });

  const {
    fields: gradingFields,
    append: appendGrading,
    remove: removeGrading,
  } = useFieldArray({
    control: form.control,
    name: "gradingScales",
  });

  const {
    fields: subjectFields,
    append: appendSubject,
    remove: removeSubject,
  } = useFieldArray({
    control: form.control,
    name: "compulsorySubjects",
  });

  return (
    <Form {...form}>
      <form id="assessmentStructureForm" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-8">
        {/* Assessment Type Section */}
        <section className="bg-white rounded-[10px]">
          {/* <div className="p-5 font-semibold">
            <h1>Assessment Type</h1>
          </div> */}

          <div className="bg-grey-100 text-sm px-10 py-4 grid grid-cols-3 gap-6 font-semibold rounded-t-[10px]">
            <h1>Assessment Type</h1>
            <h1>Total Score (%)</h1>
            <h1>Applicable Classes</h1>
          </div>

          <div className="py-4">
            {assessmentFields.map((field, index) => (
              <div key={field.id} className="bg-white mb-3 px-5 relative">
                <div className="grid grid-cols-3 gap-4 text-sm bg-[#F2F5F8] px-4 py-3 rounded-md w-[95%]">
                  <InputField name={`assessmentTypes.${index}.type`} placeholder="e.g. Mid-term Exam" control={form.control} />
                  <InputField
                    name={`assessmentTypes.${index}.totalScore`}
                    placeholder="e.g. 30"
                    control={form.control}
                    type="number"
                  />
                  <InputField
                    name={`assessmentTypes.${index}.applicableClasses`}
                    placeholder="e.g. class1,class2"
                    control={form.control}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeAssessment(index)}
                  className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                  disabled={assessmentFields.length === 1}
                >
                  <TrashIcon />
                </button>
              </div>
            ))}
          </div>

          <div className="p-5 border-t">
            <button
              type="button"
              onClick={() => appendAssessment({ type: "", totalScore: "", applicableClasses: "" })}
              className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
            >
              <PlusIcon />
              Add Category
            </button>
          </div>
        </section>

        {/* Grading Scale Section */}
        <section>
          <div className="mb-6 font-semibold">
            <h1>Grading Scale</h1>
          </div>

          <div className="bg-white rounded-[10px]">
            <div className="bg-grey-100 text-sm px-10 py-4 grid grid-cols-3 gap-6 font-semibold rounded-t-[10px]">
              <h1>Grade</h1>
              <h1>Score Range (%)</h1>
              <h1>Remarks</h1>
            </div>

            <div className="py-4 bg-white">
              {gradingFields.map((field, index) => (
                <div key={field.id} className="bg-white mb-3 px-5 relative">
                  <div className="grid grid-cols-3 gap-4 text-sm bg-[#F2F5F8] px-4 py-3 rounded-md w-[95%]">
                    <InputField name={`gradingScales.${index}.grade`} placeholder="e.g. A+" control={form.control} />
                    <InputField name={`gradingScales.${index}.scoreRange`} placeholder="e.g. 70-100" control={form.control} />
                    <InputField name={`gradingScales.${index}.remarks`} placeholder="e.g. Excellent" control={form.control} />
                  </div>

                  <button
                    type="button"
                    onClick={() => removeGrading(index)}
                    className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                    disabled={gradingFields.length === 1}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </div>
            <div className="p-5 border-t">
              <button
                type="button"
                onClick={() => appendGrading({ grade: "", scoreRange: "", remarks: "" })}
                className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
              >
                <PlusIcon />
                Add Grade
              </button>
            </div>
          </div>
        </section>

        {/* Compulsory Subjects Section */}
        <section className="">
          <div className="mb-6 font-semibold">
            <h1>Compulsory Subjects</h1>
          </div>

          <div className="bg-white rounded-[10px]">
            <div className="bg-grey-100 text-sm px-10 py-4 grid grid-cols-3 gap-6 font-semibold rounded-t-[10px]">
              <h1>Compulsory Subject</h1>
              <h1>Applicable Classes</h1>
              <h1>Pass Mark (%)</h1>
            </div>
            <div className="py-4 bg-white">
              {subjectFields.map((field, index) => (
                <div key={field.id} className="bg-white mb-3 px-5 relative">
                  <div className="grid grid-cols-3 gap-4 text-sm bg-[#F2F5F8] px-4 py-3 rounded-md w-[95%]">
                    <InputField
                      name={`compulsorySubjects.${index}.subject`}
                      placeholder="e.g. Mathematics"
                      control={form.control}
                    />
                    <InputField
                      name={`compulsorySubjects.${index}.applicableClasses`}
                      placeholder="e.g. class1,class2"
                      control={form.control}
                    />
                    <InputField
                      name={`compulsorySubjects.${index}.passMark`}
                      placeholder="e.g. 50"
                      control={form.control}
                      type="number"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => removeSubject(index)}
                    className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                    disabled={subjectFields.length === 1}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </div>
            <div className="p-5 border-t">
              <button
                type="button"
                onClick={() => appendSubject({ subject: "", applicableClasses: "", passMark: "" })}
                className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
              >
                <PlusIcon />
                Add New Subject
              </button>
            </div>
          </div>
        </section>
      </form>
    </Form>
  );
};

export default AssessmentForm;
