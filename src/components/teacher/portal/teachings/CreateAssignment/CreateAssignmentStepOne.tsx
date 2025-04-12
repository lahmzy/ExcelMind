"use client";

import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import RecipientSelector from "@/components/teacher/portal/announcement/RecipientSelector";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dispatch, SetStateAction } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  assignmentName: z.string(),
  dueDate: z.union([z.date().transform((val) => new Date(val).toISOString()), z.string()]),
  targetUserIds: z.array(z.object({ fullName: z.string(), id: z.string() })),
  classLevelIds: z.array(z.string()),
  totalPoints: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "'Total Points' must be a valid number"),
  showAnswersImmediately: z.boolean(),
  showAnswersOnlyAfterGrading: z.boolean(),
});

export type FormType = z.infer<typeof FormSchema>;

const CreateAssignmentStepOne = ({
  setQuestionType,
  questionType,
  setCurrentStep,
}: {
  setQuestionType: Dispatch<SetStateAction<"mcq" | "shortAnswer">>;
  questionType: "mcq" | "shortAnswer";
  setCurrentStep: Dispatch<SetStateAction<number>>;
}) => {
  const form = useForm<FormType>({
    defaultValues: {
      assignmentName: "",
      dueDate: "",
      targetUserIds: [],
      classLevelIds: [],
      totalPoints: 0,
      showAnswersImmediately: false,
      showAnswersOnlyAfterGrading: false,
    },
    resolver: zodResolver(FormSchema),
  });

  async function submit(val: FormType) {
    console.log(val);
  }

  const selectedUsers = form.watch("targetUserIds");
  return (
    <main className={`p-4 bg-background rounded-lg`}>
      <div className="">
        <FormProvider {...form}>
          <form className="" id="createEventForm" onSubmit={form.handleSubmit(submit)}>
            <div className="space-y-4">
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
                      onClick={() => {
                        setQuestionType(item.type as "mcq" | "shortAnswer");
                      }}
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

              <InputField
                control={form.control}
                name="assignmentName"
                label="Assignment Name"
                placeholder="Enter assignment name"
              />

              <div className="flex flex-col gap-2">
                <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Due Date</label>
                <DatePicker name={`dueDate`} control={form.control} className="flex-1 border-grey-200 rounded-[5px] text-sm" />
              </div>

              <FormField
                control={form.control}
                name="targetUserIds"
                render={() => (
                  <FormItem>
                    <FormLabel className="font-medium text-sm tracking-[0%] text-black">For</FormLabel>
                    <RecipientSelector disableParent={true} />
                    <FormMessage />
                  </FormItem>
                )}
              />
              {selectedUsers.length > 0 && (
                <div className="flex gap-2 overflow-x-auto">
                  {selectedUsers?.map((user) => {
                    function removeFromList() {
                      const list = [...selectedUsers];
                      const filtered = list.filter((usr) => usr.id !== user.id);
                      form.setValue("targetUserIds", filtered);
                    }
                    return (
                      <div
                        key={user.id}
                        className="flex min-w-fit gap-3 justify-center items-center p-3 border border-[#F48C06] bg-[#F48C0633] rounded-[100px]"
                      >
                        <span className="font-medium text-xs text-black tracking-[0%]">{user.fullName}</span>
                        <Button type="button" variant="link" className="h-auto p-0 shadow-none" onClick={removeFromList}>
                          X
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}

              <InputField
                control={form.control}
                name="totalPoints"
                label="Total Points"
                placeholder="100"
                type="number"
                otherProps={{ min: 0, max: 100 }}
              />

              <div className="flex gap-2">
                <FormField
                  control={form.control}
                  name="showAnswersImmediately"
                  render={({ field }) => (
                    <FormControl>
                      <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
                        <p className="text-sm text-[#302F37]">Show answers immediately after selection</p>

                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="data-[state=checked]:bg-success-green"
                        />
                      </div>
                    </FormControl>
                  )}
                />

                <FormField
                  control={form.control}
                  name="showAnswersOnlyAfterGrading"
                  render={({ field }) => (
                    <FormControl>
                      <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
                        <p className="text-sm text-[#302F37]">Show answers only after grading</p>

                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="data-[state=checked]:bg-success-green"
                        />
                      </div>
                    </FormControl>
                  )}
                />
              </div>

              <div className="flex items-center justify-end gap-[10px]">
                <div className="w-[100px] text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200">
                  <FormButton
                    //   isLoading={loading}
                    type="submit"
                    className="rounded-none p-1 py-[15.5px] bg-button font-medium text-sm text-white h-auto pr-4"
                    onClick={() => setCurrentStep(2)}
                  >
                    Next
                  </FormButton>
                </div>
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </main>
  );
};

export default CreateAssignmentStepOne;
