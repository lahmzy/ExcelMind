import { Button } from "@/components/ui/button";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { ChevronLeft } from "lucide-react";
import React from "react";

const StepControl = () => {
  const { decrementStudentStep, studentStep } = useAdminCreateUserStore();
  console.log({ studentStep });

  return (
    <Button onClick={() => decrementStudentStep()} className="size-8 border border-[#d9d8de] bg-white p-2 rounded-full">
      <ChevronLeft color="#302F37" size={10} />
    </Button>
  );
};

export default StepControl;
