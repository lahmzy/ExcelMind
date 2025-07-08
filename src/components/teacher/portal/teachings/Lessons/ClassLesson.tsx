"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useTeacherCurrentAcademicSession } from "@/hooks/graphql/queries/teacher/useAcademicSession";
import { useTeacherSubjectTimetable } from "@/hooks/graphql/queries/teacher/useTeacherSubjectTimetable";
import { cn } from "@/lib/utils";
import { IPeriod } from "@/store/admin-tempTimetable-store";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { ArrowDown2, Book, Clock, More, Note, Video } from "iconsax-react";
import { Plus } from "lucide-react";
import moment from "moment";
import { useParams } from "next/navigation";
import { useState } from "react";

const values = [
  {
    data: [
      {
        day: "Monday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
      {
        day: "Tuesday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
    ],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Physics",
  },
  {
    data: [
      {
        day: "Monday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
      {
        day: "Tuesday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
    ],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Physics",
  },
  {
    data: [
      {
        day: "Monday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
      {
        day: "Tuesday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
    ],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Biology",
  },
  {
    data: [
      {
        day: "Monday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
      {
        day: "Tuesday",
        classContent: [
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Biostatistic",
            id: "132332",
          },
          {
            type: "assignment",
            title: "Matrix - Assignment",
            description: "100 pts OPEN Due date: 08 Nov, 2025. 11:59PM",
            id: "132532",
          },
          {
            type: "note",
            title: "Lesson Note",
            description: "Introduction to Geostatistic",
            id: "132532",
          },
        ],
      },
    ],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Geology",
  },
];

const ClassLesson = () => {
  const params = useParams();
  const selectedSubjectClassId = params.classId;

  const { academicYear, isLoading: isAcademicSessionLoading } = useTeacherCurrentAcademicSession();

  const { data, isLoading } = useTeacherSubjectTimetable(academicYear?.id || "");

  const timetable = [...(data?.filter((item) => item.classLevelId === selectedSubjectClassId)?.[0]?.days || [])]?.map(
    (timeT) => ({
      ...timeT,
      classContent: [],
    }),
  );

  return (
    <Accordion type="single" collapsible className="w-full space-y-4">
      <Lesson />
      {/* {values?.map((item, i) => <Lesson {...item} key={i} />)} */}
    </Accordion>
  );
};

function Lesson() {
  const params = useParams();
  const selectedSubjectClassId = params.classId;
  const selectedSubjectId = params.subjectId;

  const { academicYear, isLoading: isAcademicSessionLoading } = useTeacherCurrentAcademicSession();

  const { data, isLoading } = useTeacherSubjectTimetable(academicYear?.id || "");

  const timetable = [...(data?.filter((item) => item.classLevelId === selectedSubjectClassId)?.[0]?.days || [])]?.map(
    (timeT) => ({
      ...timeT,
      classContent: [],
    }),
  );

  const orderedTimetable = timetable?.sort(
    (a, b) => daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase()),
  );
  console.log({ orderedTimetable });
  return (
    <AccordionItem value={"1"} className="border border-red-black bg-white px-4 py-2 rounded-[8px]">
      <AccordionTrigger>
        <div className="text-start">
          {/* TODO: replace this after lesson note and curriculum have been implemented  */}
          <p className="text-base text-black font-medium mb-1">
            Week 1{/* Week 1 ({moment().format("DD/MM/YYYY")}) - ({moment().format("DD/MM/YYYY")}) */}
          </p>
          {/* <p className="font-medium text-xs text-grey-500 capitalize">{day}</p> */}
        </div>
      </AccordionTrigger>
      <AccordionContent>
        {orderedTimetable?.length > 0 ? (
          // Check if selectedSubjectId exists in any period across all days
          orderedTimetable.some((day) => day.periods.some((per) => per.subjectId === selectedSubjectId)) ? (
            orderedTimetable.map((day) =>
              day.periods
                .filter((per) => per.subjectId === selectedSubjectId)
                .map((item, i) => <AccordionContentItem {...item} key={i} day={day.day} />),
            )
          ) : (
            <p className="text-center">No Class Scheduled</p>
          )
        ) : (
          <p className="text-center">No Class Scheduled</p>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

interface IAccordionItemProps extends Omit<IPeriod, "day"> {
  day: string;
}

function AccordionContentItem({ day, virtualClassroom, endTime, startTime, id }: IAccordionItemProps) {
  const [showContent, setShowContent] = useState(false);
  const { setIsLiveClass, setRoomInfo } = useLiveClassStore();
  const classContent = [];
  const params = useParams();
  const selectedSubjectClassId = params.classId;

  console.log(virtualClassroom);

  // Check if current time is within 5 minutes before startTime and endTime
  const now = moment();
  const start = moment(startTime, "HH:mm").subtract(5, "minutes");
  const end = moment(endTime, "HH:mm");
  const isWithinClassTime = now.isBetween(start, end);
  const isWithinClassDay = now.format("dddd").toLowerCase() === day.toLowerCase();

  return (
    <div className="border-t-[0.5px] border-grey-300 p-4">
      <div className="flex gap-4 mb-4">
        <div className="size-10 rounded-full flex items-center justify-center bg-accent-yellow-200">
          <Note size={24} color="#fff" />
        </div>
        <div className="flex-1 space-y-2">
          <span className="capitalize">{day || ""}</span>
          <span className="flex gap-1 items-center">
            <Clock color="#DB4A35" size={16} />
            <span className="text-error-red text-xs font-medium">
              {moment(startTime, "HH:mm").format("h:mma")}-{moment(endTime, "HH:mm").format("h:mma")}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Button className="text-white bg-white py-2 border-[0.5px] border-primary-blue-300 text-primary-blue-300">
            <Plus color="#094989" /> Add Content
          </Button>

          {isWithinClassTime && isWithinClassDay && (
            <Button
              className="text-white py-2 bg-primary-blue-300"
              onClick={() => {
                if (virtualClassroom?.roomUUID) {
                  setRoomInfo({
                    roomToken: virtualClassroom?.roomUUID,
                    classArmId: selectedSubjectClassId as string,
                    periodId: id,
                    startTime,
                    endTime,
                  });
                  setIsLiveClass(true);
                }
              }}
              disabled={!virtualClassroom?.roomUUID}
            >
              <Video className="" color="white" />
              Start Class
            </Button>
          )}
        </div>
      </div>
      {/* Class Content */}
      <div>
        <Button variant="link" className="text-primary-blue-300 p-0 space-x-2" onClick={() => setShowContent(!showContent)}>
          Show Content{" "}
          <ArrowDown2 size={16} color="#094989" className={cn("duration-200 transition-all", showContent && "rotate-180")} />
        </Button>
        {showContent && (
          <div className="grid grid-cols-2 gap-4">
            {/* {[classContent].map((day, i) => (
              <LessonContentItem key={i} {...day} />
            ))} */}
          </div>
        )}
      </div>
    </div>
  );
}
interface ContentItemProps {
  type: string;
  title: string;
  description: string;
  id: string;
}

function LessonContentItem({ type, title, description, id }: ContentItemProps) {
  return (
    <div className="flex p-2 border-[0.5px] border-grey-300 bg-white gap-2 items-center rounded-[8px]">
      <div className="rounded-full size-8 border-[0.5px] border-warning-yellow flex items-center justify-center">
        <Book size={16} color="#F8A60A" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-xs text-black ">{title}</p>
        <p className="font-medium text-xs text-grey-500"> {description}</p>
      </div>
      <More size={16} className="rotate-90" color="#8999A9" />
    </div>
  );
}
export default ClassLesson;
