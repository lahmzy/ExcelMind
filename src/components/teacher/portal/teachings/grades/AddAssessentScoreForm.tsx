import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, parseISO } from "date-fns";
import { Add, CloseCircle, Trash } from "iconsax-react";
import { CalendarIcon } from "lucide-react";
import { FC, useState } from "react";
import { Control, useFieldArray, UseFieldArrayRemove, useForm } from "react-hook-form";
import { z } from "zod";
import { assessmentTypeOptions } from "./gradesData";

const FormSchema = z.object({
  addScore: z.array(
    z.object({
      assessmentTitle: z.string().min(2, "Assessment  Title is required"),
      assessmentType: z.string().min(2, "Assessmnet Type is required"),
      assessmentScore: z.string().min(2, "Assessment Score is required"),
      dateTime: z.string().min(1, "Date is required"),
    }),
  ),
});

export type FormType = z.infer<typeof FormSchema>;

interface SectionProps {
  index: number;
  control: Control<FormType>;
  form: ReturnType<typeof useForm<FormType>>;
  remove: UseFieldArrayRemove;
}

const FormSection = ({ control, index, form, remove }: SectionProps) => {
  // const error = form.formState.errors.curriculum?.[index]?.curriculumUpload?.message;

  const [calendarOpen, setCalendarOpen] = useState(false);

  return (
    <section className="flex flex-col gap-4 px-4 py-4 rounded-[16px] bg-[#EDF8FF] ">
      <SelectField
        control={control}
        name={`addScore.${index}.assessmentTitle`}
        options={[
          { label: "Introduction to Calculus", value: "123" },
          { label: "Introduction to Algebra", value: "322" },
        ]}
        className="placeholder:text-sm rounded-[5px] text-sm "
        placeholder="Introduction to Calculus"
        label="Assessment Title"
        labelClassName="lg:text-base"
      />
      <div className="grid grid-cols-2 gap-x-2">
        <SelectField
          control={control}
          name={`addScore.${index}.assessmentType`}
          options={assessmentTypeOptions}
          className="placeholder:text-sm rounded-[5px] text-sm"
          placeholder="Introduction to Calculus"
          label="Asssessmet Type"
          labelClassName="lg:text-base"
        />
        <InputField
          labelClassName="text-grey-500 font-medium text-base lg:text-base"
          type="text"
          control={form.control}
          name={`addScore.${index}.assessmentScore`}
          placeholder="20/90"
          label="Assessment Score"
          className="text-grey-500"
        />
      </div>

      <div className="flex gap-2 items-center">
        <FormField
          control={form.control}
          name={`addScore.${index}.dateTime`}
          render={({ field }) => (
            <FormItem className="space-y-2 flex flex-col grow">
              <FormLabel className="text-base text-grey-500 font-medium">Due Date/Time</FormLabel>
              <FormControl className="">
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger className="min-w-[200px] self-start" asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full h-[54px] flex justify-between text-left font-medium text-base text-em-black truncate",
                        !field.value && "text-muted-foreground",
                      )}
                    >
                      {field.value ? format(parseISO(field.value), "dd MMM, yyyy. hh:mmaaa").toUpperCase() : "Pick a date"}

                      <CalendarIcon />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value ? parseISO(field.value) : undefined}
                      onSelect={(date) => {
                        if (date) {
                          field.onChange(date.toISOString());
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <p className="bg-[#EBDEE1] p-1 rounded-full self-end">
          <Trash onClick={() => remove(index)} size={24} color="#E53E3E" />
        </p>
      </div>
    </section>
  );
};

interface AddAssessentScoreFormProp{
  handleOpenModal: (state: boolean) => void
}

const AddAssessmentScoreForm:FC<AddAssessentScoreFormProp> = ({handleOpenModal}) => {
  const form = useForm<FormType>({
    defaultValues: {
      addScore: [
        {
          assessmentScore: "",
          assessmentTitle: "",
          assessmentType: "ASSIGNMENT",
          dateTime: "",
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });

  const { append, fields, remove } = useFieldArray({
    name: "addScore",
    control: form.control,
  });

  const onSubmit = async (formData: FormType) => {

    console.log(formData)
  };

  return (
    <div className="bg-background rounded-lg">
      <header className="border-b border-b-grey-300">
        <div className="flex justify-between items-center px-8 py-4">
          <h2 className="font-medium text-2xl text-[#1A1A1A]">Add Assessment Score</h2>
          <CloseCircle onClick={() => handleOpenModal(false)} size={24} color="#566676" />
        </div>
      </header>
      <main className="px-8 py-8">
        <Form {...form}>
          <form
            id="addScore"
            onSubmit={form.handleSubmit(
              (values) => onSubmit(values),
              (errors) => {
                console.log("Validation Errors:", errors);
              },
            )}
            className="space-y-4 mt-2"
          >
            <>
              {fields?.map((field, index) => (
                <FormSection remove={remove} key={field.id} index={index} control={form.control} form={form} />
              ))}
              <div className="">
                <Badge
                  onClick={() =>
                    append({
                      assessmentScore: "",
                      assessmentTitle: "",
                      assessmentType: "",
                      dateTime: "",
                    })
                  }
                  className="inline-flex items-center gap-2 cursor-pointer text-foreground group bg-[#CFE5FC] rounded-full px-4 py-2 whitespace-nowrap"
                >
                  <Add size={24} color="#107FEF" />
                  <span className="inline-block text-foreground group-hover:text-white font-medium text-xs">Add</span>
                </Badge>
              </div>
            </>
          </form>
        </Form>
        <footer className="flex justify-end border-t border-t-grey-300 pt-4 mt-4">
          <div className="flex gap-4 items-center">
            <Button onClick={() => handleOpenModal(false)} type="button" className="text-grey-500 min-w-[105px] bg-background hover:text-background text-xs h-10 px-2 border border-grey-500 rounded-[5px]">
              Cancel
            </Button>
            <Button form="addScore" className="text-background min-w-[105px] bg-primary-blue-300 text-xs h-10 px-2 border border-grey-500 rounded-[5px]">
              Submit
            </Button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AddAssessmentScoreForm;
