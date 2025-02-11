import { cn } from "@/lib/utils";
import useSchoolSetupStore from "@/store/school-setup-store";
import { TickCircle } from "iconsax-react";
import { Circle } from "lucide-react";
import Image from "next/image";

interface List {
  id: number;
  text: string;
  icon: string;
  complete: boolean;
  onClick: VoidFunction;
}
function StepTracker({ steps }: { steps: any[] }) {
  const { step, completedSteps } = useSchoolSetupStore();
  console.log({ step });
  return (
    <div className="rounded-lg bg-white p-6 shadow-md space-y-8 h-fit">
      <div className="grid grid-cols-6">
        <Image src="/icons/dummy_logo.svg" alt="Profile" width={50} height={50} className="" />

        <div className="w-full col-span-5">
          <h3 className="text-base font-medium">{steps?.[0].title}</h3>

          <div className="flex justify-between gap-5 pt-2 items-center w-full">
            <div className="relative h-2 w-full rounded-full bg-gray-200">
              <div
                className="absolute h-full rounded-full bg-green-500"
                style={{ width: `${(completedSteps.length / 5) * 100}%` }}
              ></div>
            </div>

            <p className="text-xs text-gray-500 whitespace-nowrap">{`${(completedSteps.length / 5) * 100}% completed`}</p>
          </div>
        </div>
      </div>

      <hr className="h-[1.2px] bg-[#DBE5F0]" />

      <ul className="mt-4 space-y-6 text-gray-700">
        {steps?.[0].checklist!.map((item: List, index: number) => (
          <li key={index} className="flex items-center space-x-2 cursor-pointer" onClick={item.onClick}>
            {completedSteps.includes(item.id) ? <TickCircle color="#4BB543" size={20} /> : <Circle size={20} color="#CDDBEA" />}
            <span
              className={cn(
                "",
                completedSteps.includes(item.id) ? "text-gray-700" : "text-gray-400",
                // item.id === Number(step) && "font-bold !text-[#302F37]",
              )}
            >
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StepTracker;
