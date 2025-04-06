import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudentClassAttendance from "./StudentClassAttendance";
import StudentSchoolAttendance from "./StudentSchoolAttendance";

const tabs = [
  { id: "school-attendance", label: "School Attendance", component: <StudentSchoolAttendance /> },
  { id: "class-attendance", label: "Class Attendance", component: <StudentClassAttendance /> },
];

const StudentsAttendance = () => {
  return (
    <main className="mt-[31px] pb-12">
      <Tabs className="w-full" defaultValue="students-attendance">
        <TabsList className="w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-2 my-0
              rounded-full px-4 data-[state=active]:text-background data-[state=active]:bg-primary-blue-300 hover:brightness-110 font-medium text-grey-400 text-sm transition-colors"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className=" p-6">
            <div className="mt-7">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  );
};

export default StudentsAttendance;
