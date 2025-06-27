"use client";

import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Category } from "iconsax-react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  categories: z.array(
    z.object({
      category: z.string(),
      isPaid: z.boolean(),
      leavePeriod: z.string(),
      eligibleStaff: z.array(z.string()),
      leaveAccrualSystem: z.string(),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

const LeaveSetup = () => {
  const form = useForm<FormType>({
    defaultValues: {
      categories: [{ category: "", leavePeriod: "", eligibleStaff: [], leaveAccrualSystem: "" }],
    },
    resolver: zodResolver(FormSchema),
  });

  const { fields, append, remove } = useFieldArray({
    name: "categories",
    control: form.control,
  });

  return (
    <section>
      <div className="max-w-[916px] mx-auto p-8 bg-grey-200">
        <h2 className="mb-8 font-bold text-lg text-black">Leave Categories</h2>
        <Form {...form}>
          <form className="space-y-8">
            {fields.map((item, index) => (
              <div className="bg-white rounded-[10px]" key={item.id}>
                <div className="px-5 py-4 flex gap-9">
                  <div className="flex items-center gap-3">
                    <Category size={20} color="#8999A9" />
                    <SelectField
                      control={form.control}
                      name={`categories.${index}.category`}
                      options={[]}
                      className="py-[10.5px] lg:py-[10.5px] px-4 large: h-auto"
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name={`categories.${index}.isPaid`}
                    render={({ field }) => (
                      <FormItem className="flex gap-[6px] justify-between items-center rounded-[5px]">
                        <FormLabel className="text-em-black text-base font-medium ">Paid Leave</FormLabel>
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
                </div>
                <div className="px-9 py-3 bg-grey-200 text-[#000]">
                  <p className="font-bold text-sm text-[#000]">Leave Policy</p>
                </div>
                <div className="px-5 py-4">
                  <div className="px-4 py-3 bg-grey-100 space-y-4">
                    <InputField
                      control={form.control}
                      placeholder="Days allowed per year"
                      name={`categories.${index}.leavePeriod`}
                      label="Leave Period"
                    />
                    <InputField
                      placeholder="Select eligible staff"
                      control={form.control}
                      name={`categories.${index}.eligibleStaff`}
                      label="Eligible Staff"
                    />
                    <InputField
                      placeholder="Set leave accrual system"
                      control={form.control}
                      name={`categories.${index}.leaveAccrualSystem`}
                      label="Leave Accrual System"
                    />
                  </div>
                </div>
              </div>
            ))}
          </form>
          <div className="mt-8 flex justify-end">
            <Button
              onClick={() =>
                append({
                  category: "",
                  eligibleStaff: [],
                  isPaid: false,
                  leaveAccrualSystem: "",
                  leavePeriod: "",
                })
              }
              className="flex items-center justify-center gap-2 py-2 px-3 h-auto rounded-full bg-white text-xs font-medium text-[#000]"
            >
              <Add size={24} color="#107FEF" />
              Add leave category
            </Button>
          </div>
        </Form>
      </div>
    </section>
  );
};
export default LeaveSetup;
