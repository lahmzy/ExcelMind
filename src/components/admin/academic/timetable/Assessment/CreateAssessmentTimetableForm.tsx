import AutoComplete from "@/components/form/AutoComplete";
import DateRangePicker from "@/components/form/DateRangePicker";
import FormButton from "@/components/form/FormButton";
import SelectField from "@/components/form/SelectField";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { CREATE_ASSESSMENT_TIMETABLE_STRUCTURE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { CLASS_MATCH } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectValue } from "@radix-ui/react-select";
import { Information } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  assessmentDate: z.object({
    from: z.union([
      z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
      z.string(),
    ]),
    to: z.union([
      z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
      z.string(),
    ]),
  }),
  assessmentType: z.string().nonempty(),
  assignSubjectTeachersAsInvigilator: z.boolean().optional(),
  autoAssignInvigilators: z.boolean(),
  classIds: z.array(z.object({ title: z.string().nonempty(), value: z.string().nonempty() })).optional(),
  endTime: z.string(),
  numberOfSubjectsPerDay: z.number().or(z.string().transform((val) => parseFloat(val))),
  startTime: z.string().nonempty(),
  subjectIds: z.array(z.object({ title: z.string().nonempty(), value: z.string().nonempty() })),
  useSameScheduleForAllClasses: z.boolean(),
  invigilatorOption: z.string().nonempty(),
  timeAllocationPerSubject: z.object({
    allotedHour: z.string().nonempty(),
    allotedMinute: z.string().nonempty(),
  }),
});

type FormType = z.infer<typeof FormSchema>;

const CreateAssessmentTimetableForm = ({ assessmentTypeId }: { assessmentTypeId?: string }) => {
  const router = useRouter();
  const { classLevels } = useClassWithArms();

  const { data, isLoading, refetch } = useAssessmentsStructure();

  const { data: teachers } = useTeachers();

  const [createAssessmentTimetableStructure, { loading }] = useMutation(CREATE_ASSESSMENT_TIMETABLE_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_createAssessmentTimetableStructure.status === "success") {
        toast.success(data?.admin_createAssessmentTimetableStructure.message);
        router.push(
          `/admin/academic/timetable/create-assessment-timetable?id=${data?.admin_createAssessmentTimetableStructure.data.id}`,
        );
      } else {
        toast.error(data?.admin_createAssessmentTimetableStructure.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const hourOptions = Array.from({ length: 7 }, (_, i) => i.toString().padStart(2, "0"));
  const minuteOptions = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
  const subjectsPerDay = Array.from({ length: 14 }, (_, i) => ({ label: (i + 1).toString(), value: (i + 1).toString() }));

  const form = useForm<FormType>({
    defaultValues: {
      assessmentType: "",
      assignSubjectTeachersAsInvigilator: false,
      autoAssignInvigilators: false,
      classIds: [],
      endTime: "",
      startTime: "",
      subjectIds: [],
      useSameScheduleForAllClasses: false,
      timeAllocationPerSubject: {
        allotedHour: "00",
        allotedMinute: "00",
      },
    },
    resolver: zodResolver(FormSchema),
  });

  const sameForAllClasses = form.watch("useSameScheduleForAllClasses");

  useEffect(() => {
    refetch();
  }, []);

  useEffect(() => {
    if (assessmentTypeId) {
      form.reset({ assessmentType: assessmentTypeId });
    }
  }, [assessmentTypeId, form]);

  const assessmentTypes = data?.assessmentStructures?.map((item) => ({ label: item.assessmentType, value: item.id })) || [];

  const subjects = data?.compulsorySubjects.map((item) => ({
    title: item.subjectName,
    value: item.id,
  }));

  const classes = classLevels?.map((item) => ({
    title: CLASS_MATCH[item.className],
    value: item.id,
  }));

  function onSubmit(val: FormType) {
    const payload = {
      assessmentType: val.assessmentType,
      assessmentDate: moment(val.assessmentDate.from).format("YYYY-MM-DD"),
      autoAssignInvigilators: val.autoAssignInvigilators,
      classIds: val.useSameScheduleForAllClasses
        ? classes.flatMap((item) => item.value)
        : val.classIds?.flatMap((item) => item.value),
      endDate: moment(val.assessmentDate.to).format("YYYY-MM-DD"),
      endTime: val.endTime,
      numberOfSubjectsPerDay: val.numberOfSubjectsPerDay,
      startDate: moment(val.assessmentDate.from).format("YYYY-MM-DD"),
      startTime: val.startTime,
      subjectIds: val.subjectIds.flatMap((item) => item.value),
      timeAllocationPerSubject: `${val.timeAllocationPerSubject.allotedHour}:${val.timeAllocationPerSubject.allotedMinute}`,
      useSameScheduleForAllClasses: val.useSameScheduleForAllClasses,
      invigilatorIds: val.invigilatorOption === "1" ? [] : teachers?.flatMap((teacher) => teacher.id),
      assignSubjectTeachersAsInvigilator: val.invigilatorOption === "1" ? true : false,
    };

    createAssessmentTimetableStructure({
      variables: {
        createAssessmentTimetableInput: payload,
      },
    });
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} id="assessment-form">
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
            {isLoading ? (
              <Loader className="animate-spin" />
            ) : (
              <SelectField
                key={Date.now()}
                label="Assessment Types"
                control={form.control}
                name="assessmentType"
                options={assessmentTypes}
                className="w-full md:max-w-[70%] rounded-[5px] border-grey-200"
                labelClassName="text-black"
              />
            )}
            <div className="">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Assessment Schedule</Label>
              <div className="bg-[#FBFDFE] border border-grey-100 space-y-5 px-4 py-3 rounded-[10px]">
                <div className="grid grid-cols-2 gap-4 items-end">
                  <DateRangePicker
                    control={form.control}
                    name="assessmentDate"
                    label="Date"
                    placeholder="Select assessment dates on calendar"
                    className="lg:py-3 rounded-[5px] border-grey-200"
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
                {!sameForAllClasses && (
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
                )}
              </div>
            </div>
            <div className="">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Assessment Invigilators</Label>
              <div className="bg-[#FBFDFE] flex gap-2 border border-grey-100 px-4 py-3 w-full md:max-w-[70%] rounded-[10px] items-center">
                <div className="flex-1">
                  <SelectField
                    control={form.control}
                    name="invigilatorOption"
                    options={[
                      { label: "Assign subject teachers", value: "1" },
                      { label: "Assign Invigilators", value: "2" },
                    ]}
                    className="w-full rounded-[5px] border-grey-200 "
                    labelClassName="text-black"
                  />
                </div>

                <FormField
                  control={form.control}
                  name="autoAssignInvigilators"
                  render={({ field }) => (
                    <FormItem className="flex items-center border-b-0 justify-between p-3 gap-3 space-y-0 ">
                      <FormLabel className="font-medium text-sm tracking-[0%] text-grey-500">Auto-assign Invigilators</FormLabel>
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
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 rounded-[10px]">
              <SelectField
                label="Number of Subjects Per Assessment Day"
                placeholder="Select number of assessment to be taken a day"
                control={form.control}
                name="numberOfSubjectsPerDay"
                options={subjectsPerDay || []}
                className="rounded-[5px] border-grey-200"
                labelClassName="text-black"
              />
              <FormField
                control={form.control}
                name="timeAllocationPerSubject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-black">Time Allocation for each Subjects</FormLabel>
                    <FormControl>
                      <div className="flex gap-2 border border-grey-200 items-center rounded-[5px] px-5">
                        <FormField
                          name="timeAllocationPerSubject.allotedHour"
                          control={form.control}
                          render={({ field }) => (
                            <FormItem className="space-y-0">
                              <Select
                                onValueChange={(value) => {
                                  field.onChange(value);
                                }}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="border-none outline-none shadow-none focus:border-transparent p-0 py-2 lg:py-3.5 h-auto">
                                    <SelectValue placeholder="00 hrs" className="placeholder:text-grey-400 text-black" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {hourOptions?.map((hr) => (
                                    <SelectItem key={hr} value={hr}>
                                      {hr}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormItem>
                          )}
                        />
                        <span className="text-sm text-black">Hrs</span>
                        :
                        <FormField
                          name="timeAllocationPerSubject.allotedMinute"
                          control={form.control}
                          render={({ field }) => (
                            <FormItem className="space-y-0">
                              <Select
                                onValueChange={(value) => {
                                  field.onChange(value);
                                }}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="border-none outline-none shadow-none focus:border-transparent p-0 py-2 lg:py-3.5 h-auto">
                                    <SelectValue placeholder="00 mins" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {minuteOptions?.map((minute) => (
                                    <SelectItem key={minute} value={minute}>
                                      {minute}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormItem>
                          )}
                        />
                        <span className="text-sm text-black">Mins</span>
                      </div>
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
            <FormButton className="w-fit" isLoading={loading}>
              Create Timetable Structure
            </FormButton>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CreateAssessmentTimetableForm;
