import FormButton from "@/components/form/FormButton";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CREATE_TIMETABLE_CONFIG, EDIT_TIMETABLE_CONFIG } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { useTimetableConfig } from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableConfig";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  academicSessionId: z.string().optional(), //for editing purposes
  allowBackToBackRestrictions: z.boolean(),
  classSpecificScheduling: z.string(),
  doublePeriodsAllowed: z.boolean(),
  maxLessonsPerCoreSubject: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "Value must be a valid number"),
  maxLessonsPerOtherSubjects: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "Value must be a valid number"),

  subjectsPerClass: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "Value must be a valid number"),
});

type FormType = z.infer<typeof FormSchema>;

const total = Array.from({ length: 14 }, (_, i) => (i + 1).toString());
const subjectsPerClass = Array.from({ length: 14 }, (_, i) => ({
  label: (i + 1).toString(),
  value: (i + 1).toString(),
}));

const Settings = () => {
  const { academicYear, isLoading } = useCurrentAcademicSession();

  const form = useForm<FormType>({
    defaultValues: {
      allowBackToBackRestrictions: false,
      classSpecificScheduling: "false",
      doublePeriodsAllowed: false,
      maxLessonsPerCoreSubject: 1,
      maxLessonsPerOtherSubjects: 1,
      subjectsPerClass: 0,
    },
    resolver: zodResolver(FormSchema),
  });

  const { data, loading: configLoading } = useTimetableConfig(academicYear?.id || "");

  useEffect(() => {
    if (data) {
      console.log({ data });
      form.reset({
        allowBackToBackRestrictions: data.allowBackToBackRestrictions,
        classSpecificScheduling: data?.classSpecificScheduling ? "true" : "false",
        doublePeriodsAllowed: data.doublePeriodsAllowed,
        maxLessonsPerCoreSubject: data.maxLessonsPerCoreSubject,
        maxLessonsPerOtherSubjects: data.maxLessonsPerOtherSubjects,
        academicSessionId: data.academicSessionId,
        subjectsPerClass: data.subjectsPerClass,
      });
    }
  }, [data]);

  console.log(form.getValues());
  const [createTimetableConfig, { loading }] = useMutation(CREATE_TIMETABLE_CONFIG, {
    onCompleted: (data) => {
      if (data?.admin_createTimetableConfig.status === "success") {
        toast.success(data.admin_createTimetableConfig.message || "Config setup created successfully");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create config setup");
    },
  });

  const [editTimetableConfig, { loading: isEditPending }] = useMutation(EDIT_TIMETABLE_CONFIG, {
    onCompleted: (data) => {
      if (data?.admin_updateTimetableConfig.status === "success") {
        toast.success(data.admin_updateTimetableConfig.message || "Config setup updated successfully");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create config setup");
    },
  });

  async function submit(val: FormType) {
    const payload = {
      ...val,
      classSpecificScheduling: val.classSpecificScheduling === "true" ? true : false,
      academicSessionId: academicYear?.id || "",
    };
    console.log(payload);
    try {
      if (val.academicSessionId) {
        await editTimetableConfig({
          variables: {
            updateTimetableConfig: payload,
          },
        });
      } else {
        await createTimetableConfig({
          variables: {
            createTimetableInput: payload,
          },
        });
      }
    } catch (error) {
      console.error(error);
    }
  }

  if (isLoading || configLoading) {
    return (
      <div className="flex justify-center items-center">
        <Loader className="animate-spins" />
      </div>
    );
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} id="timetableCustomization">
        <div className="flex flex-wrap justify-end items-center gap-3 mb-8">
          <Button
            type="button"
            className="bg-white border border-grey-200 py-2.5 px-4 rounded-5px text-custom-blue"
            onClick={() => form.reset()}
          >
            Reset to default
          </Button>
          <div>
            <FormButton
              isLoading={loading || isEditPending}
              className="border border-custom-blue bg-custom-blue text-white py-2.5 px-4 rounded-5px h-auto "
            >
              Save Changes
            </FormButton>
          </div>
        </div>
        <main>
          <Card className="border border-grey-100 shadow-sm shadow-[#DBE5F066] rounded-[10px]">
            <CardHeader>
              <CardTitle className="font-bol text-lg text-black tracking-[0%]">Customization Rules</CardTitle>
              <Separator className="bg-grey-200" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-[66px]">
                <div className="md:basis-3/5 space-y-4">
                  <SelectField
                    label="Subjects Per Class"
                    control={form.control}
                    name="subjectsPerClass"
                    options={subjectsPerClass}
                    placeholder="Select maximum subject per class"
                    disabled={loading || isEditPending}
                    key={Date.now() + 1}
                  />
                  <SelectField
                    label="Class-Specific Scheduling"
                    control={form.control}
                    name="classSpecificScheduling"
                    options={[
                      { label: "Uniform for all class arms", value: "false" },
                      { label: "Unique for each class arm  ", value: "true" },
                    ]}
                    placeholder="Uniform"
                    disabled={loading || isEditPending}
                    key={Date.now() + 2}
                  />
                  <FormField
                    control={form.control}
                    name="doublePeriodsAllowed"
                    render={({ field }) => (
                      <FormItem className="flex items-center border-[0.5px] border-grey-300 justify-between px-2 py-4 gap-3 space-y-0 ">
                        <FormLabel className="font-medium text-sm tracking-[0%] text-grey-500">Double Periods Allowed?</FormLabel>
                        <FormControl>
                          <Switch
                            className="data-[state=checked]:bg-success-green h-5 w-8"
                            thumbClassName="size-4 data-[state=checked]:translate-x-3"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            disabled={loading || isEditPending}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="md:basis-2/5 space-y-4">
                  <Card className="mb-4 border border-grey-100 shadow-sm shadow-[#DBE5F066] rounded-[10px]">
                    <CardHeader className="pb-5">
                      <CardTitle className="font-medium text-base text-black tracking-[0%]">
                        Maximum Lessons Per Subject
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="basis-3/5 space-y-4">
                        <FormField
                          control={form.control}
                          name="maxLessonsPerCoreSubject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="mb-2 font-medium text-xs gap-1 lg:text-sm text-gray-500 flex items-center">
                                <div className="size-2.5 min-w-2.5 rounded-full bg-success-green"></div> Apply to All Core
                                Subjects (Math, English, Science)
                              </FormLabel>

                              <Select
                                onValueChange={(value) => {
                                  field.onChange(value);
                                }}
                                value={String(field.value)}
                                disabled={loading || isEditPending}
                                key={Date.now() + 3}
                              >
                                <FormControl>
                                  <SelectTrigger
                                    className={cn(
                                      "flex h-auto text-gray-700 px-5 py-2 lg:p-3 w-full text-sm border bg-white ring-offset-white focus-visible:ring-[1px] focus:border-0 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-md border-gray-300",
                                      !field.value && "text-gray-400",
                                    )}
                                  >
                                    <SelectValue placeholder="Select maximum subject per class" />
                                  </SelectTrigger>
                                </FormControl>

                                <SelectContent>
                                  {total.map((option) => (
                                    <SelectItem key={option} value={String(option)} className="font-medium">
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="maxLessonsPerOtherSubjects"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="mb-2 gap-1 font-medium text-xs lg:text-sm text-gray-500 flex items-center">
                                <div className="size-2.5 min-w-2.5 rounded-full bg-primary-teal-300"></div>Apply to other subjects
                              </FormLabel>

                              <Select
                                onValueChange={(value) => {
                                  field.onChange(value);
                                }}
                                value={String(field.value)}
                                disabled={loading || isEditPending}
                                key={Date.now() + 4}
                              >
                                <FormControl>
                                  <SelectTrigger
                                    className={cn(
                                      "flex h-auto text-gray-700 px-5 py-2 lg:p-3 w-full text-sm border bg-white ring-offset-white focus-visible:ring-[1px] focus:border-0 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-md border-gray-300",
                                      !field.value && "text-gray-400",
                                    )}
                                  >
                                    <SelectValue placeholder="Select Maximum lessons" />
                                  </SelectTrigger>
                                </FormControl>

                                <SelectContent>
                                  {total.map((option) => (
                                    <SelectItem key={option} value={String(option)} className="font-medium">
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </CardContent>
                  </Card>
                  <FormField
                    control={form.control}
                    name="allowBackToBackRestrictions"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between gap-3 space-y-0 ">
                        <FormLabel className="font-normal text-base tracking-[0%] text-grey-400">
                          Allow back-to-back restrictions on core subject
                        </FormLabel>
                        <FormControl>
                          <Switch
                            className="data-[state=checked]:bg-success-green h-5 w-8"
                            thumbClassName="size-4 data-[state=checked]:translate-x-3"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            disabled={loading || isEditPending}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </form>
    </Form>
  );
};

export default Settings;
