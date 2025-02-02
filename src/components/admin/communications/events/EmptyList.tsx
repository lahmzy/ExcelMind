import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";
import React from "react";

const EmptyList = ({ text }: { text: string }) => {
  return (
    <Card className="border-none shadow-md">
      <CardContent>
        <div className="py-[138.5px]">
          <div className="flex flex-col justify-center items-center space-y-2 py-4">
            <CalendarDays color="#24B7C9" size={20} />
            <p className="text-base text-grey-400">{text}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmptyList;
