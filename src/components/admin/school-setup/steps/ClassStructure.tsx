import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";
import ClassForm from "./setup-forms/ClassForm";

const ClassStructure = ({ step }: { step: number }) => {
  const handleSubmit = () => {
    console.log("Form data:");
  };

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="classStructureForm" />
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker step={step} />
        <div className="col-span-1 lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-6 space-y-6">
          <h1 className="font-semibold opacity-80">Class Structure</h1>
          <ClassForm onSubmit={handleSubmit} />
        </div>
      </section>
    </main>
  );
};

export default ClassStructure;
