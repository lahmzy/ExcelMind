"use client";

import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dispatch, SetStateAction } from "react";
import { Form, useFormContext } from "react-hook-form";
import { QuizFormType } from "./QuizMain";
import AssignmentAssignees from "../CreateAssignment/AssignmentAssignees"; // Reusing the assignees component

const CreateQuizStepOne = ({ setCurrentStep }: { setCurrentStep: Dispatch<SetStateAction<string>> }) => {
  const form = useFormContext<QuizFormType>();

  async function submit(val: QuizFormType) {
    console.log(val);
  }
  
  const selectedUsers = form.watch("assigneeIds") || [];

  return (
    <main className={`p-6 px-[29px] bg-background rounded-lg max-w-[546px]`}>
      <div className="">
        <Form {...form}>
          <form className="" id="createQuizForm" onSubmit={form.handleSubmit(submit)}>
            <div className="space-y-4">
              <InputField control={form.control} name="name" label="Quiz Name" placeholder="Enter quiz name" />

              <div className="flex flex-col gap-2">
                <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Due Date</label>
                <DatePicker name={`dueDate`} control={form.control} className="flex-1 border-grey-200 rounded-[5px] text-sm" />
              </div>

              <FormField
                control={form.control}
                name="classArmIds"
                render={() => (
                  <FormItem>
                    <FormLabel className="font-medium text-sm tracking-[0%] text-black">For</FormLabel>
                    <AssignmentAssignees />
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {selectedUsers && selectedUsers.length > 0 && (
                <div className="flex gap-2 overflow-x-auto">
                  {selectedUsers?.map((user) => {
                    function removeFromList() {
                      const list = [...selectedUsers];
                      const filtered = list.filter((usr) => usr.id !== user.id);
                      form.setValue("assigneeIds", filtered);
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

              <div className="flex flex-col gap-2">
                <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Total Points</label>
                <InputField
                  control={form.control}
                  name="points"
                  placeholder="Enter total points"
                  type="number"
                  className="flex-1 border-grey-200 rounded-[5px] text-sm"
                />
              </div>

              <div className="flex justify-end">
                <FormButton
                  type="button"
                  className="bg-primary-blue-300 rounded-[5px] font-medium text-sm text-white py-[14px] px-[22px]"
                  onClick={async () => {
                    const isValid = await form.trigger(["name", "dueDate", "classArmIds", "points"]);
                    if (isValid) {
                      setCurrentStep("2");
                    }
                  }}
                >
                  Continue
                </FormButton>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </main>
  );
};

export default CreateQuizStepOne;
