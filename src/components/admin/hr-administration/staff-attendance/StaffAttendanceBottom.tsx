import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OtherStaff from "./OtherStaff";
import TeachersTab from "./TeachersTab";
import { FC } from "react";


interface StaffAttendanceBottomProps {
  currentDate: string
}

const StaffAttendanceBottom:FC<StaffAttendanceBottomProps> = ({currentDate}) => {

  const tabs = [
    { id: "teachers-tab", label: "Teacher", component: <TeachersTab currentDate={currentDate} /> },
    { id: "other-staff", label: "Other Staff", component: <OtherStaff currentDate={currentDate}  /> },
  ];
  
  return (
    <main className="mt-[31px] pb-12">
      <Tabs className="w-full" defaultValue="teachers-tab">
        <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                           rounded-none px-4 data-[state=active]:text-em-black
                           data-[state=active]:bg-transparent hover:text-blue-600 font-semibold text-grey-400 text-sm transition-colors"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className=" p-6">
            <div className="">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  );
};

export default StaffAttendanceBottom;
