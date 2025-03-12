import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrganizationSetup } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { cn } from "@/lib/utils";
import useSchoolSetupStore from "@/store/school-setup-store";

import { ArrowRight, TickCircle } from "iconsax-react";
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
  const { step } = useSchoolSetupStore();
  const { user } = useCurrentUser();
  const { data, isLoading, refetch } = useOrganizationSetup();
  console.log({ data });

  if (isLoading) {
    return <Skeleton className="w-full h-[400px]" />;
  }
  return (
    <div className="rounded-lg bg-white p-6 shadow-md space-y-8 h-fit">
      <div className="flex gap-4 items-center">
        <Image src={user?.avatarUrl ?? "/icons/dummy_logo.svg"} alt="Profile" width={50} height={50} className="" />
        <div className="flex-1">
          <h3 className="text-base font-medium">{steps?.[0].title}</h3>

          <div className="flex justify-between gap-5 pt-2 items-center w-full">
            <div className="relative h-2 w-full rounded-full bg-gray-200">
              <div
                className="absolute h-full rounded-full bg-green-500"
                style={{ width: `${data?.setupCompletion ?? 0}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 whitespace-nowrap">{`${data?.setupCompletion || 0}% Completed`}</p>
          </div>
        </div>
      </div>

      <hr className="h-[1.2px] bg-[#DBE5F0]" />

      <ul className="mt-4 space-y-6 text-gray-700 ">
        {steps?.[0].checklist!.map((item: List, index: number) => {
          const stepItem = data?.setupProgress.find((val) => val.step === item.text);
          const stepIndex = data?.setupProgress.findIndex((val) => val.step === item.text) || 0;
          const isNextStep = data?.setupProgress[stepIndex - 1]?.completed === true && !stepItem?.completed;

          return (
            <li key={index} className={cn("w-full  cursor-pointer", item.id !== Number(step) && "cursor-not-allowed")}>
              <Button
                className="flex w-full items-center h-auto min-h-[32px] p-0 justify-start bg-transparent rounded-none hover:bg-transparent"
                onClick={item.onClick}
                disabled={stepItem?.completed}
              >
                {stepItem?.completed ? <TickCircle color="#4BB543" size={20} /> : <Circle size={20} color="#CDDBEA" />}
                <span className={cn("ml-2  text-gray-400", isNextStep && "text-black")}>{item.text}</span>
                {/* {item.id === Number(step) && !stepItem?.completed && ( */}
                {isNextStep && (
                  <div className="ml-auto size-[30px] rounded-full bg-primary-blue-100 flex justify-center items-center">
                    <ArrowRight color="#107FEF" size={14} />
                  </div>
                )}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default StepTracker;
