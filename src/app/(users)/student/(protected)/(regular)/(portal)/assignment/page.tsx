"use client";

import AssignmentCard from "@/components/student/portal/assignment/AssignmentCard";
import { assignmentTabsLabel } from "@/components/student/portal/assignment/assignmentData";
import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useStudentSubject from "@/hooks/graphql/queries/student/assignment/useStudentSubject";
import useStudentGetAssessments from "@/hooks/graphql/queries/student/useStudentGetAssessments";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { getDaysUntilDate } from "@/lib/utils";
import useSubjectStore from "@/store/subject-store";
import { Record, RecordCircle } from "iconsax-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import pencil from "../../../../../../../../public/images/pencil.png";

const tabs = [
  { id: "all", label: "All", component: <></> },
  { id: "english", label: "English", component: <></> },
  { id: "biology", label: "Biology", component: <></> },
  { id: "geography", label: "Geography", component: <></> },
  { id: "history", label: "History", component: <></> },
  { id: "physics", label: "Physics", component: <></> },
];

const Page = () => {
  const { subject, setSubject } = useSubjectStore();
  const [value, setValue] = useState("ALL");

  const [newAssignment, setNewAssignment] = useState(true);

  const { user } = useCurrentUser();

  const { data: studentSubject, loading } = useStudentSubject({ classLevelId: user?.classLevelId });
  const { data: studentAssessment, loading: isLoading } = useStudentGetAssessments({
    subjectId: subject?.id,
    assessmentType: "ASSIGNMENT",
    statusFilter:value
  });

  useEffect(() => {
    if (studentSubject.length > 0 && subject === null) {
      const first = studentSubject[0];

      setSubject({ id: first.id, subjectName: first.subjectName });
    }
  }, [studentSubject, subject, setSubject]);

  return (
    <section>
      <header className="flex justify-between items-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold leading-8 text-em-black">Assignment</h1>
          <p className="text-[#566676] text-base font-normal leading-5">
            Attend to your individual assignments as allocated to you
          </p>
        </div>
        <Image src={pencil} className="hidden sm:inline-block" alt="pencil" width={92} height={94} />
      </header>
      {newAssignment && (
        <div className="relative flex mt-4 mb-2 items-center justify-between px-4 py-2  bg-[#FBE4BB]">
          <p className="text-sm text-em-black font-medium">You have a new assignment</p>
          <span className="block absolute bg-[#F8A60A] h-full left-0 w-1"></span>
          <Button className="border border-primary-blue-300 bg-transparent font-medium text-sm rounded-[5px] hover:cursor-pointer px-4 h-7 text-primary-blue-300">
            View
          </Button>
        </div>
      )}
      <main className="flex gap-12">
        <aside className="flex-col gap-2 hidden sm:flex min-w-[362px]">
          <h2 className="text-em-black font-bold text-base">Subjects</h2>
          {loading && <p>Loading... students subjects</p>}
          <div className="flex flex-col gap-[15px]">
            {studentSubject.map((item) => {
              return (
                <div
                  key={item.id} // Use item.id instead of index
                  className={`bg-background border ${subject?.id === item.id ? "border-[#094989]" : "border-[#E1E9F1]"}  rounded-[12px] p-[22px]`}
                >
                  <div className="flex justify-between">
                    <span className="inline-block text-[#506375] text-xs font-normal">{item.subjectName}</span>
                    {subject?.id === item.id ? (
                      <RecordCircle
                        onClick={() => setSubject({ id: item?.id, subjectName: item?.subjectName })}
                        size={18}
                        color="#094989"
                      />
                    ) : (
                      <Record
                        onClick={() => setSubject({ id: item?.id, subjectName: item?.subjectName })}
                        size={18}
                        color="#AFBDCA"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
        <section className="grow flex flex-col gap-4">
          {/* DesktopTabs */}
          <header className="sm:flex items-center justify-between hidden">
            <CustomRadio assignmentRadio data={assignmentTabsLabel} setValue={setValue} value={value} />
            <h2 className="text-black font-medium text-base">3 new assignments</h2>
          </header>
          {/* Mobile */}
          <header className="sm:hidden">
            <Tabs className="w-full mt-4 overflow-x-scroll default-scroll max-w-[400px]" defaultValue="all">
              <TabsList className="w-full flex justify-start bg-tranparent gap-[15px] px-0">
                {studentSubject.map((item) => (
                  <TabsTrigger
                    key={item.id} // Use item.id instead of implicit index
                    value={item.id}
                    onClick={() => setSubject({ id: item.id, subjectName: item.subjectName })}
                    className=" data-[state=active]:border-[#094989] data-[state=active]:shadow-none py-2 my-0
             data-[state=active]:text-[#094989] hover:brightness-110 font-medium border border-grey-200 rounded-full text-grey-400 text-sm transition-colors"
                  >
                    {item.subjectName}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </header>
          <main className="flex flex-col gap-[23px]">
            {isLoading ? (
              <div>Loading... Assignments</div>
            ) : !studentAssessment?.length ? (
              <p className="min-h-200 flex  items-center text-em-balck">No Assignment for this subject</p>
            ) : (
              studentAssessment.map((item, index) => (
                <AssignmentCard
                  title={item?.name}
                  questionsNumber={item?.questions?.length}
                  daysLeft={getDaysUntilDate(item?.dueDate)}
                  isCompleted={item?.isCompleted || false}
                  key={`${item.id}::${index}`} // Use item.id or fallback to a unique identifier
                  assessmentId={item?.id || ""}
                  subjectId={item?.subject?.id || ""}
                  link={`/student/assignment-full/${item?.subject?.id}/${item?.id}`}
                />
              ))
            )}
          </main>
        </section>
      </main>
    </section>
  );
};

export default Page;
