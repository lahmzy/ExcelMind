import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";

const Settings = () => {
  const form = useForm();
  function submit() {}
  return (
    <div>
      <div className="flex justify-end items-center gap-3 mb-8">
        <Button className="bg-white border border-grey-200 py-2.5 px-4 rounded-5px text-custom-blue">Reset to default</Button>
        <Button className="border border-custom-blue bg-custom-blue text-white py-2.5 px-4 rounded-5px ">Save Changes</Button>
      </div>
      <main>
        <Card className="border border-grey-100 shadow-sm shadow-[#DBE5F066] rounded-[10px]">
          <CardHeader>
            <CardTitle className="font-bol text-lg text-black tracking-[0%]">Customization Rules</CardTitle>
            <Separator className="bg-grey-200" />
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(submit)}>
                <div className="flex gap-[66px]">
                  <div className="basis-3/5 space-y-4">
                    <SelectField
                      label="Subjects Per Class"
                      control={form.control}
                      name=""
                      options={[]}
                      placeholder="Select maximum subject per class"
                    />
                    <SelectField
                      label="Class-Specific Scheduling"
                      control={form.control}
                      name=""
                      options={[]}
                      placeholder="Uniform"
                    />
                    <FormField
                      control={form.control}
                      name="sameForAll"
                      render={({ field }) => (
                        <FormItem className="flex items-center border-[0.5px] border-grey-300 justify-between px-2 py-4 gap-3 space-y-0 ">
                          <FormLabel className="font-medium text-sm tracking-[0%] text-grey-500">
                            Double Periods Allowed?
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
                  </div>
                  <div className="basis-2/5 space-y-4">
                    <Card className="mb-4 border border-grey-100 shadow-sm shadow-[#DBE5F066] rounded-[10px]">
                      <CardHeader className="pb-5">
                        <CardTitle className="font-medium text-base text-black tracking-[0%]">
                          Maximum Lessons Per Subject
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="basis-3/5 space-y-4">
                          <SelectField
                            label="Apply to All Core Subjects (Math, English, Science)"
                            control={form.control}
                            name=""
                            options={[]}
                            placeholder="Select maximum subject per class"
                          />
                          <SelectField
                            label="Apply to other subjects"
                            control={form.control}
                            name=""
                            options={[]}
                            placeholder="Uniform"
                          />
                        </div>
                      </CardContent>
                    </Card>
                    <FormField
                      control={form.control}
                      name="sameForAll"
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
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Settings;
