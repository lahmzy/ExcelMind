"use client";

import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import RecipientSelector from "@/components/teacher/portal/announcement/RecipientSelector";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dispatch, SetStateAction } from "react";
import { FormProvider, useFormContext } from "react-hook-form";
import { AssignmentFormType } from "./AssignmentMain";

const CreateAssignmentStepOne = ({ setCurrentStep }: { setCurrentStep: Dispatch<SetStateAction<number>> }) => {
  const form = useFormContext<AssignmentFormType>();

  async function submit(val: AssignmentFormType) {
    console.log(val);
  }
  return (
    <main className={`p-6 px-[29px] bg-background rounded-lg max-w-[546px]`}>
      <div className="">
        <FormProvider {...form}>
          <form className="" id="createEventForm" onSubmit={form.handleSubmit(submit)}>
            <div className="space-y-4">
              {/* <div className="space-y-2">
                <label className="mb-3 font-medium text-xs lg:text-sm text-gray-500 block">Select assessment type</label>
                <div className="flex gap-2">
                  {[
                    {
                      type: "SHORT_ANSWER",
                      icon: Note,
                      label: "Short answer",
                    },
                    {
                      type: "MULTIPLE_CHOICE",
                      icon: TaskSquare,
                      label: "MCQ",
                    },
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => {
                        form.setValue("assessmentType", item.type as "ESSAY" | "MIXED" | "MULTIPLE_CHOICE" | "SHORT_ANSWER");
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                        assessmentType !== item.type
                          ? "bg-white text-[#566676] border-[#CDDBEA] shadow-sm" // Inactive style (using gray as per image)
                          : "bg-[#F48C0633] text-[#F48C06] border-[#F48C06]" // Active style (orange) - adjusted opacity
                      }`}
                    >
                      <item.icon size={16} color={assessmentType === item.type ? "#F48C06" : "#CDDBEA"} />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div> */}

              <InputField control={form.control} name="name" label="Assignment Name" placeholder="Enter assignment name" />

              <div className="flex flex-col gap-2">
                <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Due Date</label>
                <DatePicker name={`dueDate`} control={form.control} className="flex-1 border-grey-200 rounded-[5px] text-sm" />
              </div>

              <FormField
                control={form.control}
                name="classLevelIds"
                render={() => (
                  <FormItem>
                    <FormLabel className="font-medium text-sm tracking-[0%] text-black">For</FormLabel>
                    <RecipientSelector disableParent={true} />
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* {selectedUsers.length > 0 && (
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
              )} */}

              <InputField
                control={form.control}
                name="points"
                label="Total Points"
                placeholder="100"
                type="number"
                otherProps={{ min: 0, max: 100 }}
              />

              {/* <div className="flex gap-2">
                <FormField
                  control={form.control}
                  name="mode"
                  render={({ field }) => (
                    <FormControl>
                      <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
                        <p className="text-sm text-[#302F37]">Show answers immediately after selection</p>

                        <Switch
                          checked={field.value === "OPEN"}
                          onCheckedChange={(val) => field.onChange(val ? "OPEN" : "CLOSED")}
                          className="data-[state=checked]:bg-success-green"
                        />
                      </div>
                    </FormControl>
                  )}
                />

                <FormField
                  control={form.control}
                  name="mode"
                  render={({ field }) => (
                    <FormControl>
                      <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
                        <p className="text-sm text-[#302F37]">Show answers only after grading</p>

                        <Switch
                          checked={field.value === "CLOSED"}
                          onCheckedChange={(val) => field.onChange(val ? "CLOSED" : "OPEN")}
                          className="data-[state=checked]:bg-success-green"
                        />
                      </div>
                    </FormControl>
                  )}
                />
              </div> */}

              <div className="flex items-center justify-end gap-[10px]">
                <FormButton
                  //   isLoading={loading}
                  type="button"
                  className=" px-[44.5px] w-fit py-2.5 h-auto bg-button font-medium text-sm text-white"
                  onClick={() => setCurrentStep(2)}
                >
                  Next
                </FormButton>
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </main>
  );
};

export default CreateAssignmentStepOne;
