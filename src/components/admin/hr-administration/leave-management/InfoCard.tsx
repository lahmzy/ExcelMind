import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, PresentionChart } from "iconsax-react";



export default function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <Card className="border-[0.8px] border-grey-100 shadow-[#DBE5F066] shadow-md">
      <CardHeader className="p-[18.46px]">
        <div className="flex items-center gap-[9.23px]">
          <div className="size-[30.7px] bg-[#CFE5FC80] rounded-full flex justify-center items-center">
            <PresentionChart size={18.46} color="#298ECE" />
          </div>
          <CardTitle className="font-bold text-sm text-black">{title}</CardTitle>
        </div>
        <hr />
      </CardHeader>
      <CardContent className="grid place-items-center">
        <div className="flex flex-col gap-6 items-center py-5 pb-10">
          <Activity size={24} color="#4BB543" />
          <p className="text-grey-500 font-medium text-base text-center">{text}</p>
        </div>
      </CardContent>
    </Card>
  );
}
