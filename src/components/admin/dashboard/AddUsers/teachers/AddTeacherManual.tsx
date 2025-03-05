import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import TeacherDialogCloseButton from "./TeacherDialogCloseButton";
import TeacherDialogCloseX from "./TeacherDialogCloseX";
import TeacherFields from "./TeacherFields";
import StepControl from "./TeacherStepControl";

const FormSchema = z.object({
  fields: z.array(
    z.object({
      fullName: z.string(),
      email: z.string().email().toLowerCase(),
      classTeacher: z.string(),
      subjects: z.array(
        z.object({
          subject: z.string(),
          class: z.string(),
        }),
      ),
    }),
  ),
});

export type FormType = z.infer<typeof FormSchema>;

const AddTeacherManual = () => {
  const { setTeacherStep, teachers, setTeachers, clearTeachers } = useAdminCreateUserStore();

  const form = useForm<FormType>({
    defaultValues: {
      fields: [
        {
          fullName: "",
          email: "",
          classTeacher: "",
          subjects: [{ subject: "", class: "" }],
        },
      ],
    },
    resolver: zodResolver(FormSchema),
    reValidateMode: "onChange",
  });

  const { fields, remove, prepend, replace } = useFieldArray({
    control: form.control,
    name: "fields",
  });

  useEffect(() => {
    if (teachers?.length > 0) {
      replace(teachers.map((teacher) => ({ ...teacher })));
    }
  }, [teachers, replace]);

  function onSubmit(val: FormType) {
    setTeachers(val.fields);
    setTeacherStep(3);
  }

  return (
    <DialogContent
      showCloseButton={false}
      className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[1200px] max-h-[95vh] overflow-y-auto"}
    >
      <div className="flex justify-end ">
        <TeacherDialogCloseX />
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <StepControl />
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Add teachers</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">Manual entry</DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <Form {...form}>
            <form className="border border-grey-200 rounded-[20px] max-w-[936px] mx-auto p-6">
              <div className="space-y-6">
                {fields.map((field, index) => (
                  <TeacherFields remove={remove} control={form.control} key={field.id} index={index} form={form} />
                ))}
              </div>
              <hr className="mt-6 mb-4" />
              <div className="">
                <Button
                  type="button"
                  onClick={() =>
                    prepend({
                      fullName: "",
                      email: "",
                      classTeacher: "",
                      subjects: [{ class: "", subject: "" }],
                    })
                  }
                  className="h-auto bg-[#CFE5FC] w-auto px-3 py-1 flex items-center justify-center gap-2 rounded-[100px] "
                >
                  <Plus /> <span className="text-xs font-medium text-[#000]">Add Teacher</span>
                </Button>
              </div>
            </form>
          </Form>
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <TeacherDialogCloseButton />
          <Button
            onClick={form.handleSubmit(onSubmit)}
            className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
          >
            Continue
          </Button>
        </div>
      </div>
    </DialogContent>
  );
};

export default AddTeacherManual;
