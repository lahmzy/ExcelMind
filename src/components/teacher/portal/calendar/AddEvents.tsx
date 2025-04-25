import AutoComplete from "@/components/form/AutoComplete";
import ComboBox from "@/components/form/ComboBox";
import DatePicker from "@/components/form/DatePicker";
import FormRadio from "@/components/form/FormRadio";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Paperclip } from "iconsax-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const colors = [
  {
    name: "teal",
    value: "#49D3FF",
  },
  {
    name: "green",
    value: "#23DDB0",
  },
  {
    name: "yellow",
    value: "#F0B620",
  },
  {
    name: "orange",
    value: "#E77D1B",
  },
  {
    name: "red",
    value: "#EB421D",
  },
  {
    name: "pink",
    value: "#f545e4",
  },
  {
    name: "purple",
    value: "#6E26E3",
  },
];

const FormSchema = z.object({
  title: z.string().min(2, { message: "Title is required" }),
  startDate: z.string(),
  endDate: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  days: z.array(z.string()),
  teachers: z.array(z.string()).optional(),
  students: z.array(z.string()).optional(),
  parents: z.array(z.string()).optional(),
  location: z.string().optional(),
  category: z.string(),
  about: z.string().optional(),
  isRecurring: z.boolean().optional(),
  file: z.any(),
  mediaCaption: z.string().optional(),
  eventColor: z.string().optional(),
});

type FormType = z.infer<typeof FormSchema>;

const AddEvents = () => {
  const form = useForm<FormType>({
    defaultValues: {
      about: "",
      category: "",
      days: [],
      endDate: "",
      endTime: "",
      location: "",
      parents: [],
      startDate: "",
      startTime: "",
      students: [],
      teachers: [],
      title: "",
      mediaCaption: "",
      isRecurring: false,
    },
    resolver: zodResolver(FormSchema),
  });
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-custom-blue h-auto py-[11.5px] px-4 rounded-[5px] shadow-none text-sm">
          <Add color="#FFF" size={20} />
          Add Events
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[1124px] xl:w-full p-0  overflow-y-scroll">
        <Card className="border-none shadow-none">
          <Form {...form}>
            <form>
              <CardHeader className="">
                <div className="flex justify-between items-center">
                  <CardTitle className="font-medium text-2xl tracking-[0%] text-[#1A1A1A]">Events</CardTitle>
                  <DialogTitle className="sr-only">Events</DialogTitle>
                  <div className="flex gap-4">
                    <DialogClose className="text-sm font-medium text-grey-500 tracking-[0%]">Cancel</DialogClose>
                    <Button className="bg-custom-blue h-auto py-[11.5px] px-4 rounded-[5px] shadow-none text-sm">Save</Button>
                  </div>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="px-8 py-4">
                <div className="grid grid-cols-2 gap-16">
                  <div className="space-y-6">
                    <div className="space-y-[10px]">
                      <InputField control={form.control} name="title" placeholder="Add Title" />
                      <FormField
                        control={form.control}
                        name="isRecurring"
                        render={({ field }) => (
                          <FormItem className="flex border-b-0 flex-row items-center justify-between rounded-lg">
                            <div className="space-y-0.5">
                              <FormLabel className="font-medium text-sm tracking-[0%] text-black">Make Event Recurring</FormLabel>
                              <FormDescription className="text-xs font-medium text-grey-500 tracking-[0px]">
                                Enable this option to automatically repeat the event at regular intervals
                              </FormDescription>
                            </div>
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="w-[26.67px] h-[21.71px] data-[state=checked]:bg-primary-blue-100"
                                thumbClassName="size-3 data-[state=checked]:translate-x-3 data-[state=checked]:bg-primary-blue-200"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <DatePicker control={form.control} name="startDate" label="Start Date" />
                      <DatePicker control={form.control} name="endDate" label="End Date" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <InputField type="time" control={form.control} name="startTime" label="Start Time" />
                      <InputField type="time" control={form.control} name="endTime" label="End Time" />
                    </div>
                    <div>
                      <AutoComplete
                        control={form.control}
                        data={[{ title: "Monday", value: "Monday" }]}
                        name="days"
                        label="Days"
                        placeholder="Days"
                        inputStyles={{
                          paddingBlock: ".75rem !important",
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <FormField
                      name="file"
                      control={form.control}
                      render={() => (
                        <FormItem>
                          <FormControl>
                            <FormLabel className="relative flex gap-[5px] items-center text-custom-blue font-bold text-sm tracking-[0%]">
                              <Paperclip size="20" color="#094989" />
                              Attach File
                              <Input type="file" className="absolute inset-0 opacity-0" />
                            </FormLabel>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <InputField control={form.control} name="mediaCaption" placeholder="Add Caption to media" />
                    <FormField
                      control={form.control}
                      name="eventColor"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Choose Event Color</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex h-full gap-2 justify-start"
                            >
                              {colors.map((item, i) => (
                                <FormItem className="flex items-center  space-y-0 relative w-fit h-full" key={i}>
                                  <FormControl className="absolute left-0 right-0 opacity-0">
                                    <RadioGroupItem value={item.value} />
                                  </FormControl>
                                  <FormLabel
                                    className={cn(
                                      "relative font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-full size-8",
                                    )}
                                    style={{ background: item.value }}
                                  >
                                    <Checkbox
                                      checked={field.value === item.value}
                                      className="size-4 opacity-0 absolute inset-0 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400 checked:bg-primary-300"
                                    />
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <div className="">
                      <AutoComplete
                        control={form.control}
                        data={[{ title: "Monday", value: "Monday" }]}
                        name="teachers"
                        placeholder="Add Teachers"
                        inputStyles={{
                          paddingBlock: ".75rem !important",
                        }}
                      />
                    </div>
                    <div>
                      <AutoComplete
                        control={form.control}
                        data={[{ title: "Monday", value: "Monday" }]}
                        name="students"
                        placeholder="Add Students"
                        inputStyles={{
                          paddingBlock: ".75rem !important",
                        }}
                      />
                    </div>
                    <div>
                      <AutoComplete
                        control={form.control}
                        data={[{ title: "Monday", value: "Monday" }]}
                        name="parents"
                        placeholder="Add Parents"
                        inputStyles={{
                          paddingBlock: ".75rem !important",
                        }}
                      />
                    </div>
                    <InputField control={form.control} name="location" placeholder="Location" className="lg:pl-7" />
                    <SelectField
                      control={form.control}
                      name="category"
                      placeholder="School Event"
                      options={[{ label: "School Event", value: "school_events" }]}
                      label="Event Category"
                      className="lg:text-sm"
                    />
                    <InputField control={form.control} name="about" placeholder="About Event" label="About Event" />
                  </div>
                </div>
              </CardContent>
            </form>
          </Form>
        </Card>
      </DialogContent>
    </Dialog>
  );
};

export default AddEvents;
