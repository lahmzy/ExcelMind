import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudentClassAttendance from "./StudentClassAttendance";
import StudentSchoolAttendance from "./StudentSchoolAttendance";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useAdminGetStudentsSchoolAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceSummary";
import useTermSession from "@/store/attendance-store";


const StudentsAttendance = () => {

  const { classesWithArms } = useClassWithArms();

  const { term: termId, setTerm } = useTermSession();
  const { academicYear } = useCurrentAcademicSession(); 



  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`,
  }));

console.log(transformedArms)

  const tabs = [
    { id: "school-attendance", label: "School Attendance", component: <StudentSchoolAttendance transformedArms={transformedArms} /> },
    { id: "class-attendance", label: "Class Attendance", component: <StudentClassAttendance transformedArms={transformedArms} /> },
  ];


  return (
    <main className="pb-12">
      <Tabs className="w-full" defaultValue="school-attendance">
        <TabsList className="w-full flex justify-start bg-tranparent border border-grey-200 px-0 max-w-[296px] ml-4 rounded-full">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className=" data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-2 my-0
              rounded-full px-4 data-[state=active]:text-background data-[state=active]:bg-primary-blue-300 hover:brightness-110 font-medium text-grey-400 text-sm transition-colors"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="">
            <div className="mt-7">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  );
};

export default StudentsAttendance;
