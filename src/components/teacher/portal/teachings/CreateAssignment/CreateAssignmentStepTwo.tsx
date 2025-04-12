import { Separator } from "@/components/ui/separator";

const CreateAssignmentStepTwo = ({
  questionType,
  setCurrentStep,
}: {
  questionType: "mcq" | "shortAnswer";
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}) => {
  return (
    <div className="flex gap-4">
      <main className={`p-4 bg-background rounded-lg w-full`}>
        <div className="">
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
            <Separator />
          </div>
        </div>
      </main>

      <main className={`p-4 bg-background rounded-lg w-full`}>
        <div className=""></div>
      </main>
    </div>
  );
};

export default CreateAssignmentStepTwo;
