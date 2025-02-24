import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { People } from "iconsax-react";
import React from "react";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-4 pt-[35.5px] pb-[51.5px]">
      <People size={24} color="#4BB543" />
      <p className="font-medium text-base text-center text-grey-500 tracking-[0%]">No Student Performance Yet</p>
    </div>
  );
}
const AllStudents = () => {
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">All Students</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EmptyState />
      </CardContent>
    </Card>
  );
};

export default AllStudents;
