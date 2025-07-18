import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import cameron from "../../../../../../public/images/cameronWwilliamson.png";
import GradeAssignmentTab from "./GradeAssignmentTab";
import GradeDetailInfo from "./GradeDetailInfo";
import GradeDetailSheetGuage from "./GradeDetailSheetGuage";
import { Add } from "iconsax-react";
import { FC } from "react";
import ComputerBasedAssignmnentTab from "./ComputerBasedAssignmnentTab";

interface ProfileAssessmentProps{
  handleOpenModal: (state: boolean) => void
}

const ProfileAssessment:FC<ProfileAssessmentProps> = ({handleOpenModal}) => {
  const tabs = [
    { id: "assignments", label: "Assignments (12)", component: <GradeAssignmentTab /> },
    { id: "tests", label: "Tests (10)", component: <div>Test</div> },
    { id: "quizzes", label: "Quizzes (05)", component: <div>Quizzes</div> },
    { id: "exam", label: "Exam", component: <div>Exam</div> },
  ];

  const cbtTabs = [
    { id: "assignments", label: "Assignments (12)", component: <ComputerBasedAssignmnentTab /> },
    { id: "tests", label: "Tests (10)", component: <div>Test</div> },
    { id: "quizzes", label: "Quizzes (05)", component: <div>Quizzes</div> },
    { id: "exam", label: "Exam", component: <div>Exam</div> },
  ];
  return (
    <div className="rounded-[20px] py-6 px-4 bg-background overflow-y-scroll default-scroll flex flex-col gap-4">
      <header className="flex justify-between pb-4 border-b border-b-grey-300">
        <div className="flex gap-2 items-center">
          <Image src={cameron} alt="cameron" width={64} height={64} />
          <div className="flex flex-col gap-2">
            <h1 className="text-lg font-bold text-em-black">Cameron Williamson</h1>
            <p className="text-base font-medium text-grey-500">ANS/2019/056</p>
            <span className="inline-block tetx-em-black font-medium text-xs">Overall GPA: 150 pts</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <Button className="text-grey-500 min-w-[105px] bg-background hover:text-background text-xs h-10 px-2 border border-grey-500 rounded-[8px]">
            Remove Student
          </Button>
          <Button className="text-background min-w-[105px] bg-primary-blue-300 text-xs h-10 px-2 border border-grey-500 rounded-[8px]">
            Message
          </Button>
        </div>
      </header>
      <section className="flex gap-4 items-center mt-4">
        <GradeDetailSheetGuage averageScore={60} totalAssigment={16} submitted={10} graded={10} notGraded={10} notSubmitted={6} />
        <div className="bg-background grid grid-cols-3 w-full px-3 py-4 gap-y-2  border-[#F2F5F8] rounded-[10px]">
          <GradeDetailInfo status="Total Assignments" amount={16} bgColor="blue" />
          <GradeDetailInfo status="Submitted" amount={10} bgColor="lightBlue" />
          <GradeDetailInfo status="Graded" amount={10} bgColor="green" />
          <GradeDetailInfo status="Not Graded" amount={10} bgColor="yellow" />
          <GradeDetailInfo status="Not Submitted" amount={6} bgColor="red" />
        </div>
      </section>
      <main>
        <header>
          <div className="flex flex-col gap-2">
            <label className="text-grey-500 text-lg">Write a Remark</label>
            <input
              className="block w-full h-[55px] rounded-[5px] border border-grey-200 px-4"
              placeholder="Excellent participation in class discussions"
            />
          </div>
        </header>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-medium text-base text-em-black">
              <div className="w-full flex justify-between items-center">
                Manual Based Assessment <span className="inline-block p-1 rounded-full bg-[#EDF8FF] mr-5"><Add onClick={() => handleOpenModal(true)} size={24} color="#094989" /></span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <main className="bg-background overview-shadow rounded-lg border border-grey-300 mt-4">
                <Tabs className="w-full rounded-lg" defaultValue="assignments">
                  <TabsList className="border-b w-full flex justify-start gap-5 bg-grey-200 rounded-t-lg rounded-none h-auto px-4">
                    {tabs.map((tab) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none pb-3 my-0
                                      rounded-none px-4 data-[state=active]:text-em-black
                                      data-[state=active]:bg-transparent hover:text-blue-600 font-meidum text-grey-400 text-xs rounded-t-lg transition-colors"
                      >
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {tabs.map((tab) => (
                    <TabsContent key={tab.id} value={tab.id} className="px-4">
                      <div className="">{tab.component}</div>
                    </TabsContent>
                  ))}
                </Tabs>
              </main>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-2">
            <AccordionTrigger className="font-medium text-base text-em-black">
             Computer Based Assessment
            </AccordionTrigger>
            <AccordionContent>
              <main className="bg-background overview-shadow rounded-lg border border-grey-300 mt-4">
                <Tabs className="w-full rounded-lg" defaultValue="assignments">
                  <TabsList className="border-b w-full flex justify-start gap-5 bg-grey-200 rounded-t-lg rounded-none h-auto px-4">
                    {tabs.map((tab) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none pb-3 my-0
                                      rounded-none px-4 data-[state=active]:text-em-black
                                      data-[state=active]:bg-transparent hover:text-blue-600 font-meidum text-grey-400 text-xs rounded-t-lg transition-colors"
                      >
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {cbtTabs.map((tab) => (
                    <TabsContent key={tab.id} value={tab.id} className="px-4">
                      <div className="">{tab.component}</div>
                    </TabsContent>
                  ))}
                </Tabs>
              </main>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </main>
    </div>
  );
};

export default ProfileAssessment;
