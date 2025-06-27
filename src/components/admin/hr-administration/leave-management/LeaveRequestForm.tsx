import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";

const LeaveRequestForm = () => {
  const form = useForm({});
  return (
    <section>
      <div className="max-w-[916px] mx-auto p-8 bg-grey-200">
        <h2 className="mb-8 font-bold text-lg text-black">Manually create staff leave request</h2>
        <Form {...form}>
          <form className="space-y-8">
            <div className="px-5 py-4 flex gap-9">
              <div className="flex items-center gap-3">
                {/* <Category size={20} color="#8999A9" /> */}
                <SelectField
                  control={form.control}
                  name=""
                  options={[]}
                  className="py-[10.5px] lg:py-[10.5px] px-4 large: h-auto"
                />
              </div>
            </div>

            <div className="px-5 py-4">
              <div className="px-4 py-3 bg-grey-100 space-y-4">
                <InputField
                  control={form.control}
                  placeholder="Days allowed per year"
                  name={`leavePeriod`}
                  label="Leave Period"
                />
                <InputField
                  placeholder="Select eligible staff"
                  control={form.control}
                  name={`eligibleStaff`}
                  label="Eligible Staff"
                />
                <InputField
                  placeholder="Set leave accrual system"
                  control={form.control}
                  name={`leaveAccrualSystem`}
                  label="Leave Accrual System"
                />
              </div>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
};
export default LeaveRequestForm;
