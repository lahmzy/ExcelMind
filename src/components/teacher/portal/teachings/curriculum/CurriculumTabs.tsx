import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LessonPlans from "./LessonPlans";
import SchoolCurriculum from "./SchoolCurriculum";
import TeachingCurriculum from "./TeachingCurriculum";

const tabs = [
  {
    id: "1",
    label: "School Curriculum",
    component: <SchoolCurriculum />,
  },
  {
    id: "2",
    label: "My Teaching Curriculum",
    component: <TeachingCurriculum />,
  },
  {
    id: "3",
    label: "Lesson Plans",
    component: <LessonPlans />,
  },
];

const CurriculumTabs = () => {
  return (
    <div>
      <Tabs className="w-full" defaultValue="1">
        <TabsList className=" w-full flex justify-start gap-5 h-auto px-2 py-3 bg-white">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="text-[#8999A9] text-xs font-medium data-[state='active']:text-black data-[state='active']:bg-[#EDF8FF]"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="py-6">
            <div className="">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
export default CurriculumTabs;
