import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { ADMIN_REQUEST_CURRICULUM_SUBMISSION } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, parseISO } from "date-fns";
import { ArrowRight2, Message, Messenger, Mobile, Sms } from "iconsax-react";
import { CalendarIcon, Loader2, X } from "lucide-react";
import moment from "moment";
import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const SendAsEnum = z.enum(["IN_APP", "WHATSAPP", "SMS", "EMAIL"]);

export type SendAsType = z.infer<typeof SendAsEnum>;

const sendAsOptions: {
  value: SendAsType;
  label: string;
  Icon: React.ComponentType<{ size?: number; className?: string; color: string }>;
}[] = [
  { value: "IN_APP", label: "In-App", Icon: Sms },
  { value: "WHATSAPP", label: "WhatsApp", Icon: Message },
  { value: "SMS", label: "SMS", Icon: Messenger },
  { value: "EMAIL", label: "Email", Icon: Mobile },
];

const FormSchema = z.object({
  allTeachers: z.boolean().optional(),
  class: z.string().min(2, "School Level is required"),
  subject: z.string().optional(),
  message: z.string().min(2, "A Message to Teachers is required"),
  sendAs: z.array(SendAsEnum).min(1, "Please select at least one delivery method"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  sendTo: z.array(z.string()).optional(),
});

export type FormType = z.infer<typeof FormSchema>;

interface RequestCurriculumProps {
  handleOpenModal: (
    modal: "viewCurriculum" | "approveCurriculum" | "rejectCurriculum" | "requestCurriculum",
    state: boolean,
  ) => void;
  transformedSchoolSubjects: {
    label: string;
    value: string;
  }[];
  transformedLevels: {
    value: string;
    label: string;
  }[];
}

const RequestCurriculum: FC<RequestCurriculumProps> = ({ handleOpenModal, transformedSchoolSubjects, transformedLevels }) => {
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      allTeachers: false,
      class: "",
      subject: "",
      message: "",
      sendAs: [],
      date: "",
      time: "",
      sendTo: [],
    },
  });

  const [requestCurriculum, { loading }] = useMutation(ADMIN_REQUEST_CURRICULUM_SUBMISSION, {
    onCompleted: (data) => {
      toast.success(data?.admin_requestCurriculumSubmission?.message);
      handleOpenModal("requestCurriculum", false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const formErrors = console.log(form.formState.errors);

  const onSubmit = async (data: FormType) => {
    console.log(5);
    // parse as local time & convert to ISO string
    const submissionDeadline = moment(data.date, "YYYY-MM-DD").startOf("day").toISOString();

    await requestCurriculum({
      variables: {
        input: {
          classLevelId: data?.class,
          message: data?.message,
          notificationChannels: data?.sendAs,
          subjectId: data?.subject || null,
          submissionDeadline: submissionDeadline,
          teacherIds: data?.sendTo || [],
          sendToAllTeachers: data?.allTeachers,
        },
      },
    });
  };

  const selectedSubject = form.watch("subject");
  const { data: teachers, isLoading } = useTeachers({ ...(selectedSubject && { subjectIds: [selectedSubject] }) });

  const teacherList = teachers.map((item) => ({ name: item?.fullName, id: item?.id }));

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-background px-8 py-8 rounded-[10px]">
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <h1 className="font-bold text-2xl text-em-black">Request Curriculum</h1>
        <p className="font-normal text-base text-grey-500">Your students have access to these</p>
      </header>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full mx-auto bg-background rounded-lg mt-6 ">
          <main className="flex flex-col gap-4">
            <FormField
              control={form.control}
              name="allTeachers"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center bg-[#E1F8F9] rounded-[5px] p-3">
                  <FormLabel className="text-em-black text-sm font-normal bg-[#E1F8F9]">
                    Send to all subject teachers for this class
                  </FormLabel>
                  <FormControl className="">
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="data-[state=checked]:bg-success-green"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {!form.watch("allTeachers") && (
              <SelectField
                control={form.control}
                name="subject"
                options={transformedSchoolSubjects}
                className="placeholder:text-sm rounded-[5px] text-sm mt-2 "
                placeholder="English Language"
                label="Subject"
                labelClassName="lg:text-base font-medium text-grey-500"
              />
            )}

            <SelectField
              control={form.control}
              name="class"
              options={transformedLevels}
              className="placeholder:text-sm rounded-[5px] text-sm mt-2 "
              placeholder="Junior Secondary School 1"
              label="Class"
              labelClassName="lg:text-base font-medium text-grey-500"
            />
            <FormField
              control={form.control}
              name={`message`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className=" font-medium text-base text-grey-500">Message to Teachers</FormLabel>
                  <FormControl>
                    <textarea
                      {...field}
                      className="w-full h-24 p-2  border border-grey-200 rounded-md focus:outline-none "
                      placeholder="Type your message here"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {!form.watch("allTeachers") &&
              (isLoading ? (
                <Loader2 className="animate-spin" size={12} />
              ) : (
                <FormField
                  control={form.control}
                  name="sendTo"
                  render={({ field }) => {
                    // convenience lookup
                    const selectedTeachers = teacherList.filter((t) => field.value?.includes(t.id));

                    const toggleTeacher = (id: string) => {
                      if (field.value?.includes(id)) {
                        field.onChange(field.value.filter((v) => v !== id));
                      } else {
                        field.onChange([...(field.value || []), id]);
                      }
                    };

                    return (
                      <FormItem className="space-y-2">
                        <FormLabel className="font-medium text-base text-grey-500">Send To</FormLabel>

                        {/* 2a) Selected teacher pills */}
                        <div className="flex flex-wrap gap-2">
                          {selectedTeachers.map((t) => (
                            <div
                              key={t.id}
                              className="flex items-center gap-4 border-[#F48C06] border bg-[#FDE8CD] rounded-full px-2 py-1"
                            >
                              <span className="text-sm inline-block">{t.name}</span>
                              <X size={14} className="cursor-pointer mt-[2px]" onClick={() => toggleTeacher(t.id)} />
                            </div>
                          ))}
                        </div>

                        <FormControl>
                          <DropdownMenu open={open} onOpenChange={setOpen}>
                            <DropdownMenuTrigger className="" asChild>
                              <Button variant="outline" className="mt-2 w-full flex justify-between">
                                <span className="inline-block">
                                  {" "}
                                  {field?.value?.length ? `+ ${field.value.length} selected` : "Select Teachers"}
                                </span>
                                <ArrowRight2
                                  size={16}
                                  color="#302F37"
                                  className={cn(open && "rotate-90 transition-all duration-200")}
                                />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="max-h-48 md:min-w-[700px] w-[600px] overflow-auto space-y-1 p-2">
                              {isLoading ? (
                                <p className="text-em-black font-medium">Loading... teacher List</p>
                              ) : !teacherList ? (
                                <p className="text-em-black font-medium">No Teacher Available for selected Subject</p>
                              ) : (
                                teacherList.map((t) => {
                                  const isChecked = field.value?.includes(t.id);
                                  return (
                                    <label
                                      key={t.id}
                                      className="flex items-center justify-between px-2 py-1 hover:bg-gray-50 rounded cursor-pointer"
                                    >
                                      <span>{t.name}</span>
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        readOnly
                                        onClick={() => toggleTeacher(t.id)}
                                        className="h-4 w-4"
                                      />
                                    </label>
                                  );
                                })
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />
              ))}
            <FormField
              control={form.control}
              name="sendAs"
              render={({ field }) => (
                <FormItem className="space-y-2 border-b border-b-[#DBE5F0] pb-2">
                  <FormLabel className="text-base text-grey-500 font-medium">Send As</FormLabel>
                  <FormControl>
                    <div className="flex flex-wrap gap-3">
                      {sendAsOptions.map(({ value, label, Icon }) => {
                        const selected = field.value.includes(value);

                        const toggle = () =>
                          field.onChange(selected ? field.value.filter((v) => v !== value) : [...field.value, value]);
                        return (
                          <Badge
                            key={value}
                            onClick={toggle}
                            className={`
                          cursor-pointer hover:bg-tranparent items-center rounded-[10px] p-3
                          border flex gap-8
                          ${selected ? "bg-blue-100 border-blue-500 text-blue-700" : "bg-white border-gray-300 text-gray-600"}
                        `}
                          >
                            <div className="flex gap-2 items-center">
                              <Icon size={18} color="#EB6449" />
                              <span className="text-base text-em-black font-medium">{label}</span>
                            </div>
                            <input
                              checked={selected}
                              onChange={toggle}
                              type="checkbox"
                              className="inline-block size-4 rounded-sm"
                            />
                          </Badge>
                        );
                      })}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div>
              <h3 className="font-medium text-base text-black">Deadline for Submission</h3>
              <div className="flex items-center gap-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="space-y-2 flex flex-col">
                      <FormLabel className="text-base text-grey-500 font-medium">Date</FormLabel>
                      <FormControl className="bg-">
                        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                          <PopoverTrigger className="min-w-[200px] self-start" asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "min-w-[200px] h-[54px] flex justify-between text-left font-normal truncate",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value ? format(parseISO(field.value), "dd/MM/yy") : "Pick a date"}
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
                <InputField
                  className="inline-block h-[54px] min-w-[200px]"
                  type="time"
                  control={form.control}
                  name={`time`}
                  label="Time"
                />
              </div>
            </div>
          </main>
          <footer className="flex justify-end gap-3">
            <Button
              onClick={() => handleOpenModal("requestCurriculum", false)}
              type="button"
              className="h-[39px] px-4 py-[10px] border border-grey-200 text-primary-blue-300 bg-background rounded-[5px]"
            >
              Cancel
            </Button>
            <Button type="submit" className="h-[39px] px-4 py-[10px] bg-primary-blue-300 text-background rounded-[5px]">
              {loading ? "submitting..." : " Request Curriculum"}
            </Button>
          </footer>
        </form>
      </Form>
    </div>
  );
};

export default RequestCurriculum;
