"use client";

import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dispatch, SetStateAction } from "react";
import { useFormContext } from "react-hook-form";
import AssignmentAssignees from "../CreateAssignment/AssignmentAssignees";
import { AssignmentFormType } from "../CreateAssignment/AssignmentMain";
import { Switch } from "@/components/ui/switch";

const CreateExamStepOne = ({ setCurrentStep }: { setCurrentStep: Dispatch<SetStateAction<string>> }) => {
  const form = useFormContext<AssignmentFormType>();
  const selectedUsers = form.watch("assigneeIds") || [];

  const removeStudent = (userId: string) => {
    const updatedStudents = selectedUsers.filter(user => user.id !== userId);
    form.setValue("assigneeIds", updatedStudents);
    
    // Find the class level of the removed student
    const removedUser = selectedUsers.find(user => user.id === userId);
    const classLevelId = removedUser?.classLevel?.id;
    
    if (classLevelId) {
      // Check if any other students in the same class are selected
      const studentsInSameClass = updatedStudents.filter(
        student => student.classLevel?.id === classLevelId
      );
      
      // Remove class level if no students remain in this class
      if (studentsInSameClass.length === 0) {
        const currentClassIds = form.getValues("classArmIds") || [];
        form.setValue(
          "classArmIds", 
          currentClassIds.filter(id => id !== classLevelId)
        );
      }
    }
  };

  return (
    <main className={`p-6 px-[29px] bg-background rounded-lg max-w-[546px]`}>
      <div className="space-y-4">
        <InputField control={form.control} name="name" label="Exam Name" placeholder="Enter Exam name" />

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
        
        {selectedUsers.length > 0 && (
          <div className="flex gap-2 overflow-x-auto">
            {selectedUsers.map((user) => (
              <div
                key={user.id}
                className="flex min-w-fit gap-3 justify-center items-center p-3 border border-[#F48C06] bg-[#F48C0633] rounded-[100px]"
              >
                <span className="font-medium text-xs text-black tracking-[0%]">{user.fullName}</span>
                <Button 
                  type="button" 
                  variant="link" 
                  className="h-auto p-0 shadow-none" 
                  onClick={() => removeStudent(user.id)}
                >
                  X
                </Button>
              </div>
            ))}
          </div>
        )}

        <InputField
          control={form.control}
          name="points"
          label="Total Points"
          placeholder="100"
          type="number"
          otherProps={{ min: 0, max: 100 }}
        />

         {/* Settings Switches */}
        
                <div className="flex gap-2 mt-2 mb-2">
                  <div className="flex justify-between items-center gap-1 flex-1 border border-grey-300 rounded-[4px] p-2">
                    <label className="text-xs font-medium text-gray-700 mb-1">Show answers immediately after selections</label>
                    <FormField
                      control={form.control}
                      name="settings.showAnswersImmediatelyAfterSelection"
                      render={({ field }) => (
                        <Switch
                          checked={!!field.value}
                          className="data-[state=checked]:bg-success-green"
                          onCheckedChange={(checked) => {
                            field.onChange(checked);
                            if (checked) {
                              form.setValue("settings.showAnswersImmediatelyAfterGrading", false);
                            }
                          }}
                        />
                      )}
                    />
                  </div>
                  <div className="flex justify-between items-center gap-1 flex-1 border border-grey-300 rounded-[4px] p-2">
                    <label className="text-xs font-medium text-gray-700 mb-1">Show answers only after grading</label>
                    <FormField
                      control={form.control}
                      name="settings.showAnswersImmediatelyAfterGrading"
                      render={({ field }) => (
                        <Switch
                          className="data-[state=checked]:bg-success-green"
                          checked={!!field.value}
                          onCheckedChange={(checked) => {
                            field.onChange(checked);
                            if (checked) {
                              form.setValue("settings.showAnswersImmediatelyAfterSelection", false);
                            }
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
        
        
        <div className="flex items-center justify-end gap-[10px]">
          <FormButton
            type="button"
            className="px-[44.5px] w-fit py-2.5 h-auto bg-button font-medium text-sm text-white"
            onClick={() => setCurrentStep("2")}
          >
            Next
          </FormButton>
        </div>
      </div>
    </main>
  );
};

export default CreateExamStepOne;