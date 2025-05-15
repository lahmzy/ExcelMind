"use client";
import CustomTabs from "@/components/tabs/Tabs";
import DailyEvent from "@/components/teacher/portal/dashboard/DailyEvent";
import Assignment from "@/components/teacher/portal/teachings/Assignment";
import Events from "@/components/teacher/portal/teachings/Events";
import Lesson from "@/components/teacher/portal/teachings/Lessons/Lesson";
import Messages from "@/components/teacher/portal/teachings/Messages";
import TeachingTimetable from "@/components/teacher/portal/teachings/timetable/TeachingTimetable";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { Add } from "iconsax-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useQueryState } from "nuqs";
import { useState } from "react";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

const tabHeader = [
  {
    label: "Subjects",
    value: "subjects",
  },
  {
    label: "Lessons",
    value: "lessons",
  },
  {
    label: "Timetable",
    value: "timetable",
  },
  {
    label: "Quizzes",
    value: "quizzes",
  },
  {
    label: "Assignments",
    value: "assignments",
  },
  {
    label: "Tests",
    value: "tests",
  },
  {
    label: "Exams",
    value: "exams",
  },
  {
    label: "CA",
    value: "ca",
  },
  {
    label: "Grades",
    value: "grades",
  },
];
const ClassInfo = () => {
  const params = useParams();
  const classId = params.classId as string;
  const subjectId = params.subjectId as string;
  const [activeKey, setActiveKey] = useQueryState("tab", { defaultValue: tabHeader[0].value });

  const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
    const pathParts = pathname
      .split("/")
      .filter((part) => part)
      .filter((item) => item !== "teacher");

    return pathParts.map((part, index) => {
      const path = `/teacher/${pathParts.slice(0, index + 1).join("/")}`;
      return {
        label: part.charAt(0).toUpperCase() + part.slice(1),
        path,
        isActive: index === pathParts.length - 1,
      };
    });
  };

  const pathname = usePathname();

  const breadcrumbs = generateBreadcrumbs(pathname);

  const [viewSubmissions, setViewSubmissions] = useState(false);

  const { classArms, isLoading } = useTeacherAssignedClass();

  const currentClass = classArms
    .flatMap((cls) =>
      cls.classArms.map((item) => ({
        className: `${cls.className} - ${item.classArmName}`,
        id: item.id,
      })),
    )
    .find((item) => item.id === classId);
  const tabContent = [
    {
      key: "subjects",
      content: <></>,
    },
    {
      key: "lessons",
      content: <Lesson />,
    },
    {
      key: "timetable",
      content: <TeachingTimetable />,
    },
    {
      key: "quizzes",
      content: <></>,
    },
    {
      key: "assignments",
      content: <Assignment viewSubmissions={viewSubmissions} setViewSubmissions={setViewSubmissions} />,
    },
    {
      key: "tests",
      content: <></>,
    },
    {
      key: "exams",
      content: <></>,
    },
    {
      key: "ca",
      content: <></>,
    },
    {
      key: "grades",
      content: <></>,
    },
  ];

  // const [activeKey, setActiveKey] = useState(tabHeader[0].value);
  // if classes is initializing show pre-class Video

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-[38px]">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-6 justify-between items-center">
            {isLoading ? (
              <Skeleton className="h-6 w-20 bg-white" />
            ) : (
              <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">{currentClass?.className || ""}</h1>
            )}
            <div className="flex gap-4">
              {activeKey === "assignments" && (
                <Link href={`/teacher/teachings/${classId}/${subjectId}/create-assignment`}>
                  <Button className="font-medium text-base text-white bg-primary-blue-300 rounded-[5px] py-[14px] px-4">
                    <Add size={20} color="#FFF" />
                    <span>Create New Assignment</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>
          {/* <div className="flex items-center gap-2">
            {breadcrumbs.map((item) => (
              <React.Fragment key={item.path}>
                {item.isActive ? (
                  <h1 className="text-black">{item.label}</h1>
                ) : (
                  <>
                    <Link href={item.path} className="text-gray-400 hover:text-gray-600">
                      <h1>{item.label}</h1>
                    </Link>
                    <ChevronRight className="h-5 w-4 font-bold" />
                  </>
                )}
              </React.Fragment>
            ))}
          </div> */}
        </div>
      </div>

      <div className="flex flex-col xl:flex-row items-start gap-4">
        <div className="w-full">
          <CustomTabs buttonClassName="px-[23.13px]" tabHeader={tabHeader} tabContent={tabContent} setActiveKey={setActiveKey} />
        </div>
        {!viewSubmissions && activeKey !== "timetable" && (
          <div className="space-y-4 w-full lg:w-fit">
            <div className="border">
              <Events />
            </div>
            <DailyEvent />
            <Messages />
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassInfo;
