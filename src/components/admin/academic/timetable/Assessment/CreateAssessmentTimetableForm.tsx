import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import SelectField from "@/components/form/SelectField";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { zodResolver } from "@hookform/resolvers/zod";
import { Information } from "iconsax-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  assessmentDate: z.string().nonempty(),
  assessmentType: z.string().nonempty(),
  autoAssignInvigilators: z.boolean(),
  classIds: z.array(z.object({ label: z.string().nonempty(), value: z.string().nonempty() })),
  endDate: z.string(),
  endTime: z.string(),
  invigilatorIds: z.array(z.object({ label: z.string().nonempty(), value: z.string().nonempty() })),
  numberOfSubjectsPerDay: z.number().or(z.string().transform((val) => parseFloat(val))),
  startDate: z.string().nonempty(),
  startTime: z.string().nonempty(),
  subjectIds: z.array(z.object({ label: z.string().nonempty(), value: z.string().nonempty() })),
  timeAllocationPerSubject: z.string(),
  useSameScheduleForAllClasses: z.boolean(),
});

type FormType = z.infer<typeof FormSchema>;

const CreateAssessmentTimetableForm = () => {
  const router = useRouter();
  const { classLevels } = useClassLevels();
  const { data, isLoading } = useAssessmentsStructure();

  const { data: teachers, isLoading: isTeachersLoading } = useTeachers();

  const form = useForm<FormType>({
    defaultValues: {
      assessmentDate: "",
      assessmentType: "",
      autoAssignInvigilators: false,
      classIds: [],
      endDate: "",
      endTime: "",
      invigilatorIds: [],
      startDate: "",
      startTime: "",
      subjectIds: [],
      timeAllocationPerSubject: "",
      useSameScheduleForAllClasses: false,
    },
    resolver: zodResolver(FormSchema),
  });

  const sameForAllClasses = form.watch("useSameScheduleForAllClasses");

  const assessmentTypes = data?.assessmentStructures?.map((item) => ({ label: item.assessmentType, value: item.id })) || [];

  const subjects = data?.compulsorySubjects.map((item) => ({
    title: item.subjectName,
    value: item.id,
  }));

  const classes = classLevels?.map((item) => ({
    title: item.className,
    value: item.id,
  }));

  const teachersList = teachers?.map((teacher) => ({
    label: `${teacher.firstName} ${teacher.lastName}`,
    value: teacher.id,
  }));

  const subjectsPerDay = Array.from({ length: 14 }, (_, i) => ({ label: (i + 1).toString(), value: (i + 1).toString() }));

  function onSubmit(val: FormType) {
    console.log(val);
    router.push("/admin/academic/timetable/create-assessment-timetable");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-8">
          <FormField
            control={form.control}
            name="useSameScheduleForAllClasses"
            render={({ field }) => (
              <FormItem className="flex items-center border-b-0 flex-row justify-between p-3 bg-[#E1F8F9] rounded-[5px]">
                <div className="space-y-0.5 flex gap-3 items-center">
                  <Information size={16} color="#08CCD5" />
                  <FormLabel className="font-medium text-base tracking-[0%] text-black">
                    Use the same timetable structure for all classes
                  </FormLabel>
                </div>
                <FormControl>
                  <Switch
                    className="data-[state=checked]:bg-success-green h-5 w-8"
                    thumbClassName="size-4 data-[state=checked]:translate-x-3"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <section className="space-y-6">
            <SelectField
              label="Assessment Types"
              control={form.control}
              name="assessmentType"
              options={assessmentTypes}
              className="w-full md:max-w-[70%] rounded-[5px]"
              labelClassName="text-black"
            />
            <div className="">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Assessment Schedule</Label>
              <div className="bg-[#FBFDFE] border border-grey-100 space-y-5 px-4 py-3 rounded-[10px]">
                <div className="grid grid-cols-2 gap-4 items-end">
                  <DatePicker
                    control={form.control}
                    name="assessmentDate"
                    label="Date"
                    placeholder="Select assessment dates on calendar"
                    className="lg:py-3 rounded-[5px]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="startTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">Start Time</FormLabel>
                          <FormControl>
                            <input
                              type="time"
                              id="startTime"
                              className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                              {...field}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="endTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">End Time</FormLabel>
                          <FormControl>
                            <input
                              type="time"
                              id="endTime"
                              className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3  border  bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                              {...field}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Subject and Class Allocation</Label>
              <div className="grid grid-cols-2 gap-6 bg-[#FBFDFE] border border-grey-100 px-4 py-3 rounded-[10px]">
                <AutoComplete
                  control={form.control}
                  name="subjectIds"
                  label="Subject Allocation"
                  placeholder=""
                  data={subjects || []}
                  inputStyles={{
                    paddingBlock: ".75rem !important",
                  }}
                />
                <AutoComplete
                  control={form.control}
                  name="classIds"
                  label="Class Allocation"
                  placeholder=""
                  data={classes || []}
                  inputStyles={{
                    paddingBlock: ".75rem !important",
                  }}
                />
              </div>
            </div>
            <div className="">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Assessment Invigilators</Label>
              <div className="bg-[#FBFDFE] flex gap-2 border border-grey-100 px-4 py-3 w-full md:max-w-[70%] rounded-[10px] items-center">
                <div className="flex-1">
                  <SelectField
                    control={form.control}
                    name="invigilatorIds"
                    options={teachersList || []}
                    className="w-full rounded-[5px]"
                    labelClassName="text-black"
                  />
                </div>
                {!sameForAllClasses && (
                  <FormField
                    control={form.control}
                    name="autoAssignInvigilators"
                    render={({ field }) => (
                      <FormItem className="flex items-center border-b-0 justify-between p-3 gap-3 space-y-0 ">
                        <FormLabel className="font-medium text-sm tracking-[0%] text-grey-500">
                          Auto-assign Invigilators
                        </FormLabel>
                        <FormControl>
                          <Switch
                            className="data-[state=checked]:bg-success-green h-5 w-8"
                            thumbClassName="size-4 data-[state=checked]:translate-x-3"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 rounded-[10px]">
              <SelectField
                label="Number of Subjects Per Assessment Day"
                placeholder="Select number of assessment to be taken a day"
                control={form.control}
                name="numberOfSubjectsPerDay"
                options={subjectsPerDay || []}
                className="rounded-[5px]"
                labelClassName="text-black"
              />
              <FormField
                control={form.control}
                name="timeAllocationPerSubject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-black">Time Allocation for each Subjects</FormLabel>
                    <FormControl>
                      <input
                        type="time"
                        id="endTime"
                        className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3  border  bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </section>
          <div className="flex justify-end gap-4">
            <DialogClose className="font-medium text-[#094989] py-[14px] px-4 border border-grey-200 rounded-[5px]">
              Cancel
            </DialogClose>
            <FormButton type="button" className="w-fit">
              Create Timetable Structure
            </FormButton>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CreateAssessmentTimetableForm;
