import ComboBox from "@/components/form/ComboBox";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { SCHOOL_SUBJECTS } from "@/lib/data";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tag } from "iconsax-react";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import ClassListAutoComplete from "../dashboard/ClassListAutoComplete";

const remarks = [
  {
    label: "Excellent",
    value: "Excellent",
  },
  {
    label: "Very Good",
    value: "Very Good",
  },
  {
    label: "Good",
    value: "Good",
  },
  {
    label: "Average",
    value: "Average",
  },
  {
    label: "Poor",
    value: "Poor",
  },
  {
    label: "Fail",
    value: "Fail",
  },
];

const FormSchema = z.object({
  assessmentStructures: z
    .array(
      z.object({
        assessmentType: z.string().min(2, "'Assessment Type' is required"),
        totalScore: z
          .number()
          .or(z.string().transform((val) => parseFloat(val)))
          .refine((val) => !isNaN(val), "'Total Score' must be a valid number"),
        classLevelIds: z.array(z.string().min(2, "'Applicable Classes' is required")),
        id: z.string().optional(),
      }),
    )
    .min(1, "At least one assessment type is required"),
  gradingScales: z
    .array(
      z.object({
        grade: z.string().min(1, "'Grade' is required"),
        rangeEnd: z
          .number()
          .or(z.string().transform((val) => parseFloat(val)))
          .refine((val) => !isNaN(val), "'Range End' must be a valid number"),
        rangeStart: z
          .number()
          .or(z.string().transform((val) => parseFloat(val)))
          .refine((val) => !isNaN(val), "'Range Start' must be a valid number"),
        remarks: z.string().min(2, "'Remarks' is required"),
        id: z.string().optional(),
      }),
    )
    .min(1, "At least one grading scale is required"),
  compulsorySubjects: z
    .array(
      z.object({
        subjectName: z.string().min(2, "'Subject' is required"),
        classLevelIds: z.array(z.string().min(2, "'Applicable Classes' is required")),
        id: z.string().optional(),
        isCoreSubject: z.boolean().default(false),
        passMark: z
          .number()
          .or(z.string().transform((val) => parseFloat(val)))
          .refine((val) => !isNaN(val), "'Pass Mark' must be a valid number"),
      }),
    )
    .min(1, "At least one compulsory subject is required"),
});

type FormType = z.infer<typeof FormSchema>;

interface AssessmentFormProps {
  onSubmit: (data: FormType) => void;
}

const AssessmentForm = ({ onSubmit }: AssessmentFormProps) => {
  const { data, isLoading: isAssessmentLoading } = useAssessmentsStructure();

  const form = useForm<FormType>({
    defaultValues: {
      assessmentStructures: [{ assessmentType: "", classLevelIds: [] }],
      gradingScales: [{ grade: "", remarks: "" }],
      compulsorySubjects: [{ subjectName: "", classLevelIds: [], isCoreSubject: false }],
    },
    resolver: zodResolver(FormSchema),
  });

  const selectedSubjects = form.watch("compulsorySubjects").map((item) => item.subjectName);

  const {
    fields: assessmentFields,
    append: appendAssessment,
    remove: removeAssessment,
  } = useFieldArray({
    control: form.control,
    name: "assessmentStructures",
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

  useEffect(() => {
    if (data) {
      if (data?.assessmentStructures.length > 0 || data?.compulsorySubjects.length > 0 || data?.gradingScales.length > 0) {
        form.reset({
          assessmentStructures: data.assessmentStructures.map((item) => {
            return { ...item, classLevelIds: item.applicableClasses ? item.applicableClasses.flatMap((cls) => cls.id) : [] };
          }),
          gradingScales: data.gradingScales,
          compulsorySubjects: data?.compulsorySubjects.map((item) => {
            return {
              ...item,
              classLevelIds: item.applicableClasses ? item.applicableClasses.flatMap((cls) => cls.id) : [],
              isCoreSubject: item.isCompulsory || false,
            };
          }),
        });
      }
    }
  }, [form, data]);

  console.log(SCHOOL_SUBJECTS.filter((subject) => !selectedSubjects.includes(subject.name)));
  console.log(form.getValues());

  if (isAssessmentLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin" />
      </div>
    );
  }
  return (
    <Form {...form}>
      <form id="assessmentStructureForm" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-8">
        {/* Assessment Type Section */}
        <section className="bg-white rounded-[10px]">
          <div className="bg-grey-100 text-sm px-10 py-4 grid grid-cols-3 gap-6 font-semibold rounded-t-[10px]">
            <h1>Assessment Type</h1>
            <h1>Total Score (%)</h1>
            <h1>Applicable Classes</h1>
          </div>

          <div className="py-4">
            {assessmentFields.map((field, index) => (
              <div key={field.id} className="bg-white mb-3 px-5 relative">
                <div className="grid grid-cols-3 gap-4 text-sm bg-[#F2F5F8] px-4 py-3 rounded-md w-[95%]">
                  <SelectField
                    name={`assessmentStructures.${index}.assessmentType`}
                    placeholder="e.g. Mid-term Exam"
                    control={form.control}
                    options={[
                      {
                        label: "Exam",
                        value: "EXAM",
                      },
                      {
                        label: "Assignment",
                        value: "ASSIGNMENT",
                      },
                      {
                        label: "Continuous Assessment",
                        value: "CA",
                      },
                      {
                        label: "Test",
                        value: "TEST",
                      },
                      {
                        label: "Quiz",
                        value: "QUIZ",
                      },
                    ]}
                  />
                  <InputField
                    name={`assessmentStructures.${index}.totalScore`}
                    placeholder="e.g. 30"
                    control={form.control}
                    type="number"
                  />
                  <FormField
                    name={`assessmentStructures.${index}.classLevelIds`}
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <ClassListAutoComplete
                            name={`assessmentStructures.${index}.classLevelIds`}
                            defaultValues={field.value}
                            onFieldChange={(val) => field.onChange(val)}
                            className=" bg-white h-full px-5 py-2 lg:p-3"
                            placeholder="e.g. All classes"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                {assessmentFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeAssessment(index)}
                    className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                    disabled={assessmentFields.length === 1}
                  >
                    <TrashIcon />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="p-5 border-t">
            <button
              type="button"
              onClick={() => appendAssessment({ assessmentType: "", totalScore: 0, classLevelIds: [] })}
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
                    <div className="flex items-center gap-5">
                      <InputField name={`gradingScales.${index}.rangeStart`} placeholder="e.g. 70" control={form.control} />
                      <div className="w-2 h-[1px] bg-[#000]"></div>
                      <InputField name={`gradingScales.${index}.rangeEnd`} placeholder="e.g. 100" control={form.control} />
                    </div>
                    <SelectField
                      control={form.control}
                      name={`gradingScales.${index}.remarks`}
                      placeholder="e.g. Excellent"
                      options={remarks}
                    />
                  </div>

                  {gradingFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeGrading(index)}
                      className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                      disabled={gradingFields.length === 1}
                    >
                      <TrashIcon />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="p-5 border-t">
              <button
                type="button"
                onClick={() => appendGrading({ grade: "", rangeEnd: 0, rangeStart: 0, remarks: "" })}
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
            <h1>All Subjects</h1>
          </div>

          <div className="bg-white rounded-[10px]">
            <div className="bg-grey-100 text-sm px-10 py-4 grid grid-cols-3 gap-6 font-semibold rounded-t-[10px]">
              <h1>All Subject</h1>
              <h1>Applicable Classes</h1>
              <h1>Pass Mark (%)</h1>
            </div>
            <div className="py-4 bg-white">
              {subjectFields.map((field, index) => (
                <div key={field.id} className="bg-white mb-3 px-5 flex items-end gap-2">
                  <div className="w-[95%]">
                    <div className="grid border grid-cols-3 gap-4 text-sm bg-[#F2F5F8] px-4 py-3 rounded-md ">
                      <ComboBox
                        control={form.control}
                        data={SCHOOL_SUBJECTS.filter(
                          (subject) => !selectedSubjects.includes(subject.name) || subject.value === field.subjectName, // allow current value to show
                        )}
                        name={`compulsorySubjects.${index}.subjectName`}
                        placeholder="e.g. Mathematics"
                        className="lg:p-3 placeholder:text-grey-100"
                      />

                      <FormField
                        name={`compulsorySubjects.${index}.classLevelIds`}
                        control={form.control}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <ClassListAutoComplete
                                name={`compulsorySubjects.${index}.classLevelIds`}
                                defaultValues={field.value}
                                onFieldChange={(val) => field.onChange(val)}
                                className=" bg-white h-full px-5 py-2 lg:p-3"
                                placeholder="e.g. JSS1"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      <InputField
                        name={`compulsorySubjects.${index}.passMark`}
                        placeholder="e.g. 50"
                        control={form.control}
                        type="number"
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name={`compulsorySubjects.${index}.isCoreSubject`}
                      render={({ field }) => (
                        <FormItem className="flex justify-end items-center gap-2">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <FormLabel className="font-medium text-xs lg:text-sm text-black flex gap-[6px] items-center py-[6px] px-3 rounded-[5px] bg-grey-100">
                            <Tag size={16} color="#094989" /> Tag as a core subject
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  </div>

                  {subjectFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSubject(index)}
                      className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 "
                      disabled={subjectFields.length === 1}
                    >
                      <TrashIcon />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="p-5 border-t">
              <button
                type="button"
                onClick={() => appendSubject({ subjectName: "", classLevelIds: [], isCoreSubject: false, passMark: 0 })}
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
