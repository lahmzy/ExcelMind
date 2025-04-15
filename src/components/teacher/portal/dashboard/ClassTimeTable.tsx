"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  GetTeacherAssignedClassResponse,
  useTeacherAssignedClass,
} from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherClassTimetable } from "@/hooks/graphql/queries/teacher/useTeacherClassTimetables";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { gql, useQuery } from "@apollo/client";
import { ArrowCircleLeft, ArrowCircleRight, ArrowLeft2, ArrowRight2, Clock, DocumentDownload, Edit2 } from "iconsax-react";
import moment from "moment";
import React, { useState } from "react";

const items = [
  {
    day: "Mon",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Tues",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Wed",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Thurs",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Fri",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
];

const ClassTimeTable = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentClassIndex, setCurrentClassIndex] = useState(0);

  const maxIndex = Math.max(0, 6); //index of day with most subjects
  const [showMore, setShowMore] = useState(false);

  const { classTeacherFor } = useTeacherAssignedClass();

  // const { classTeacherFor } = useTeacherAssignedClass();

  const myClasses = classTeacherFor?.flatMap((item) =>
    item.classArms.map((val) => ({
      title: `${item.className} - ${val.classArmName}`,
      value: val.id,
    })),
  );

  const { data, isLoading } = useTeacherTimetable({ classArmId: myClasses?.[currentClassIndex]?.value || "" });
  const { data:classTimetable, } = useTeacherClassTimetable({ classArmId: myClasses?.[currentClassIndex]?.value || "" });

  console.log({ data, classTimetable });

  function handleNext() {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  }
  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }
  function handleNextClass() {
    if (currentIndex < maxIndex) {
      setCurrentClassIndex(currentClassIndex + 1);
    }
  }
  function handlePrevClass() {
    if (currentIndex > 0) {
      setCurrentClassIndex(currentClassIndex - 1);
    }
  }

  const currentDay = showMore ? items : items.filter((item) => item.day === moment().format("ddd")) || [];

  return (
    <div>
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <Button className="p-0" variant="ghost" onClick={handlePrevClass}>
            <ArrowLeft2 size={24} color="#8999A9" />
          </Button>
          <span className="font-bold text-black">{myClasses[currentClassIndex]?.title || "Class"} Timetable</span>
          <Button variant="ghost" className="p-0" onClick={handleNextClass}>
            <ArrowRight2 size={24} color="#8999A9" />
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <Button className="font-medium text-xs text-grey-400" variant="ghost">
            <DocumentDownload size={14} color="#8999A9" /> Download
          </Button>
          <Button variant="ghost" className="font-medium text-xs text-grey-400">
            <Edit2 size={14} color="#8999A9" /> Edit
          </Button>
        </div>
      </div>
      <Separator />
      <div className="flex p-4">
        <div className="max-w-8 flex justify-center items-center">
          <Button variant="ghost" onClick={handlePrev}>
            <ArrowCircleLeft size="16" color="#8999A9" />
          </Button>
        </div>
        <div className="flex-1 space-y-4 border-x p-2 border-grey-300 max-w-[774px] [@media(width>=1400px)]:max-w-[884px]">
          {currentDay?.map((item) => (
            <div className="flex gap-4 items-center" key={item.day}>
              <div className="w-9 font-medium text-sm text-grey-400">{item.day}</div>
              <div className="flex flex-1 gap-4 overflow-x-hidden max-w-[604px] xl:max-w-[664px] [@media(width>=1400px)]:max-w-full">
                {item.subjects?.slice(currentIndex, currentIndex + 5).map((subject, index) => (
                  <div className="min-w-[174px] p-2 space-y-3 border-[0.5px] border-grey-300 rounded-[8px]" key={index}>
                    <div className="flex gap-2.5 items-center">
                      <div className="size-[26px] flex items-center justify-center rounded-full text-[8px] text-white bg-primary-blue-200">
                        MTH
                      </div>
                      <span className="font-medium text-sm text-black">{subject.name}</span>
                    </div>
                    <Badge className="h-auto bg-grey-100 text-xs tracking-[0%] font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px]">
                      <Clock size={16} color="#302F37" />
                      <span>{`${moment().format("hh:mma")}-${moment().format("hh:mma")}`}</span>
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-8 flex justify-center items-center">
          <Button variant="ghost" onClick={handleNext}>
            <ArrowCircleRight size="16" color="#8999A9" />
          </Button>
        </div>
      </div>
      <Separator />
      <div className="flex justify-end py-2 px-4">
        <Button variant="link" className="font-medium text-xs text-primary-blue-300" onClick={() => setShowMore(!showMore)}>
          {showMore ? "View less" : "View more"}
        </Button>
      </div>
    </div>
  );
};

export default ClassTimeTable;
