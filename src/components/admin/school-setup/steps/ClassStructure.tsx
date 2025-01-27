import ClassIcon from "@/components/icons/ClassIcon";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";
import { z } from "zod";
import TrashIcon from "@/components/icons/TrashIcon";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import PlusIcon from "@/components/icons/PlusIcon";
import InputField from "@/components/form/InputField";

type ClassStructureType = {
  step: string;
};

const FormSchema = z.object({
  juniorSecondary: z.array(
    z.object({
      className: z.string().min(2, "'Class Name' is required"),
      classArms: z.array(z.string().min(2, "'Class Arm' is required")),
    })
  ),

  secondarySchool: z.array(
    z.object({
      className: z.string().min(2, "'Class Name' is required"),
      classArms: z.array(z.string().min(2, "Class Arm is required")),
    })
  ),
});

type FormType = z.infer<typeof FormSchema>;

const ClassStructure = ({ step }: ClassStructureType) => {
  const form = useForm<FormType>({
    defaultValues: {
      juniorSecondary: [{ className: "", classArms: [""] }], // Default for Junior Secondary
      secondarySchool: [{ className: "", classArms: [""] }], // Default for Secondary School
    },
    resolver: zodResolver(FormSchema),
  });

  // Field arrays for Junior Secondary and Secondary School
  const {
    fields: juniorFields,
    append: appendJunior,
    remove: removeJunior,
  } = useFieldArray({
    control: form.control,
    name: "juniorSecondary",
  });

  const {
    fields: secondaryFields,
    append: appendSecondary,
    remove: removeSecondary,
  } = useFieldArray({
    control: form.control,
    name: "secondarySchool",
  });

  function onSubmit(val: FormType) {
    console.log("Form Values:", val);
  }

  // Handlers for Junior Secondary
  const handleAddJuniorClass = () => {
    appendJunior({ className: "", classArms: [""] });
  };

  const handleDeleteJuniorClass = (index: number) => {
    if (juniorFields.length > 1) {
      removeJunior(index);
    }
  };

  const handleAddJuniorClassArm = (classIndex: number) => {
    const classArms = form.getValues(`juniorSecondary.${classIndex}.classArms`);
    form.setValue(`juniorSecondary.${classIndex}.classArms`, [
      ...classArms,
      "",
    ]);
  };

  const handleDeleteJuniorClassArm = (classIndex: number, armIndex: number) => {
    const classArms = form.getValues(`juniorSecondary.${classIndex}.classArms`);
    if (classArms.length > 1) {
      form.setValue(
        `juniorSecondary.${classIndex}.classArms`,
        classArms.filter((_, i) => i !== armIndex)
      );
    }
  };

  // Handlers for Secondary School
  const handleAddSecondaryClass = () => {
    appendSecondary({ className: "", classArms: [""] });
  };

  const handleDeleteSecondaryClass = (index: number) => {
    if (secondaryFields.length > 1) {
      removeSecondary(index);
    }
  };

  const handleAddSecondaryClassArm = (classIndex: number) => {
    const classArms = form.getValues(`secondarySchool.${classIndex}.classArms`);
    form.setValue(`secondarySchool.${classIndex}.classArms`, [
      ...classArms,
      "",
    ]);
  };

  const handleDeleteSecondaryClassArm = (
    classIndex: number,
    armIndex: number
  ) => {
    const classArms = form.getValues(`secondarySchool.${classIndex}.classArms`);
    if (classArms.length > 1) {
      form.setValue(
        `secondarySchool.${classIndex}.classArms`,
        classArms.filter((_, i) => i !== armIndex)
      );
    }
  };

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="classStructureForm" />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker step={step} />

        <div className="col-span-1 lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-6 space-y-6">
          <h1 className="font-semibold opacity-80">Class Structure</h1>

          <Form {...form}>
            <form
              id="classStructureForm"
              onSubmit={form.handleSubmit(onSubmit)}
              className="border space-y-12"
            >
              {/* Junior Secondary School Section */}
              <section className="bg-white">
                <div className="flex gap-3 p-5 font-semibold bg-white">
                  <ClassIcon />
                  <h1>Junior Secondary School</h1>
                </div>

                <div className="bg-[#DBE5F0] text-sm px-10 py-4 grid grid-cols-2 gap-6 font-semibold">
                  <h1>Class Name</h1>
                  <h1>Class Arms</h1>
                </div>

                {/* Dynamic Junior Secondary Fields */}
                {juniorFields.map((field, classIndex) => (
                  <div key={field.id} className="bg-white mb-6 p-5 relative">
                    <div className="grid grid-cols-2 gap-4 text-sm bg-[#F2F5F8] p-5 rounded-md w-[95%]">
                      {/* Class Name Field */}
                      <InputField
                        name={`juniorSecondary.${classIndex}.className`}
                        placeholder="e.g. JSS1"
                        control={form.control}
                      />

                      {/* Class Arms Fields */}
                      <div className="flex-col flex justify-center gap-4">
                        {form
                          .watch(`juniorSecondary.${classIndex}.classArms`)
                          .map((arm, armIndex) => (
                            <div
                              key={armIndex}
                              className="flex gap-2 items-center justify-between"
                            >
                              <div className="w-full flex-grow">
                                <InputField
                                  name={`juniorSecondary.${classIndex}.classArms.${armIndex}`}
                                  placeholder="e.g. Gold"
                                  control={form.control}
                                />
                              </div>

                              {/* Delete Class Arm Button */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteJuniorClassArm(
                                    classIndex,
                                    armIndex
                                  )
                                }
                                className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2"
                                disabled={
                                  form.watch(
                                    `juniorSecondary.${classIndex}.classArms`
                                  ).length === 1
                                }
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          ))}

                        {/* Add Class Arm Button */}
                        <button
                          type="button"
                          onClick={() => handleAddJuniorClassArm(classIndex)}
                          className="bg-[#CFE5FC] hover:bg-blue-200 rounded-full p-2 w-fit mx-auto"
                        >
                          <PlusIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Delete Class Button */}
                    <button
                      type="button"
                      onClick={() => handleDeleteJuniorClass(classIndex)}
                      className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                      disabled={juniorFields.length === 1}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}

                {/* Add Junior Class Button */}
                <div className="p-5 border-t">
                  <button
                    type="button"
                    onClick={handleAddJuniorClass}
                    className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
                  >
                    <PlusIcon />
                    Add Class
                  </button>
                </div>
              </section>

              {/* Secondary School Section */}
              <section className="bg-white">
                <div className="flex gap-3 p-5 font-semibold bg-white">
                  <ClassIcon />
                  <h1>Secondary School</h1>
                </div>

                <div className="bg-[#DBE5F0] text-sm px-10 py-4 grid grid-cols-2 gap-6 font-semibold">
                  <h1>Class Name</h1>
                  <h1>Class Arms</h1>
                </div>

                {/* Dynamic Secondary School Fields */}
                {secondaryFields.map((field, classIndex) => (
                  <div key={field.id} className="bg-white mb-6 p-5 relative">
                    <div className="grid grid-cols-2 gap-4 text-sm bg-[#F2F5F8] p-5 rounded-md w-[95%]">
                      {/* Class Name Field */}
                      <InputField
                        name={`secondarySchool.${classIndex}.className`}
                        placeholder="e.g. SS1"
                        control={form.control}
                      />

                      {/* ClassArms Fields */}
                      <div className="flex-col flex justify-center gap-4">
                        {form
                          .watch(`secondarySchool.${classIndex}.classArms`)
                          .map((stream, streamIndex) => (
                            <div
                              key={streamIndex}
                              className="flex gap-2 items-center justify-between"
                            >
                              <div className="w-full flex-grow">
                                <InputField
                                  name={`secondarySchool.${classIndex}.classArms.${streamIndex}`}
                                  placeholder="e.g. Science"
                                  control={form.control}
                                />
                              </div>

                              {/* Delete Stream Button */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteSecondaryClassArm(
                                    classIndex,
                                    streamIndex
                                  )
                                }
                                className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2"
                                disabled={
                                  form.watch(
                                    `secondarySchool.${classIndex}.classArms`
                                  ).length === 1
                                }
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          ))}

                        {/* Add Stream Button */}
                        <button
                          type="button"
                          onClick={() => handleAddSecondaryClassArm(classIndex)}
                          className="bg-[#CFE5FC] hover:bg-blue-200 rounded-full p-2 w-fit mx-auto"
                        >
                          <PlusIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Delete Class Button */}
                    <button
                      type="button"
                      onClick={() => handleDeleteSecondaryClass(classIndex)}
                      className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
                      disabled={secondaryFields.length === 1}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}

                {/* Add Secondary Class Button */}
                <div className="p-5 border-t">
                  <button
                    type="button"
                    onClick={handleAddSecondaryClass}
                    className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
                  >
                    <PlusIcon />
                    Add Class
                  </button>
                </div>
              </section>
            </form>
          </Form>
        </div>
      </section>
    </main>
  );
};

export default ClassStructure;
