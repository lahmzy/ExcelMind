"use client";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GENERATE_ASSESSMENT_TIMETABLE, UPDATE_ASSESSMENT_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import useAssessmentTimetable, { GET_ASSESSMENT_TIMETABLE, ResponseData } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import {
  GET_ASSESSMENT_TIMETABLE_STRUCTURE,
  useAssessmentTimetableStructure,
} from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetableStructure";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { cn } from "@/lib/utils";
import { useTempAssessmentTimetableStore } from "@/store/admin-tempAssessmentTT-store";
import { ApolloCache, DefaultContext, MutationFunctionOptions, OperationVariables, useMutation } from "@apollo/client";
import { ArrowLeft2, ArrowRight2, Calendar } from "iconsax-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import EditAssessmentTimetableStructure from "./EditAssessmentTimetableStructure";

const FormSchema = z.object({});

const temp = [
  {
    classId: "5ebfc152-d6fa-416c-aeaa-ac4d7db68111",
    className: "JSS1",
    timetable: {
      classId: "5ebfc152-d6fa-416c-aeaa-ac4d7db68111",
      className: "JSS1",
      subjects: [
        {
          date: "2025-04-25",
          endTime: "10:30",
          formattedDate: "Apr 25, 2025",
          formattedTime: "09:00 - 10:30",
          id: "d667d8b1-495a-40c0-aa05-d2bd7e5f434a",
          invigilators: [
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
            {
              id: "18ba596f-c527-4f9d-941e-3562bb9053ed",
              name: "Teacher 1",
            },
          ],
          startTime: "09:00",
          status: "DRAFT",
          subjectId: "9ca99364-8257-4bbd-9af5-1393c20f8023",
          subjectName: "Chemistry",
        },
        {
          date: "2025-04-25",
          endTime: "12:00",
          formattedDate: "Apr 25, 2025",
          formattedTime: "10:30 - 12:00",
          id: "73f09940-3803-427c-aac0-64f1bd741f0b",
          invigilators: [
            {
              id: "046fcdf4-45a5-40c7-830c-9204574adfc5",
              name: "Teacher 2",
            },
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
          ],
          startTime: "10:30",
          status: "DRAFT",
          subjectId: "987bcf1b-a085-4eb0-b23a-fe91be194f62",
          subjectName: "Maths",
        },
      ],
    },
  },
  {
    classId: "19c3b7e5-f487-414f-a24f-be2912fb3651",
    className: "SS1",
    timetable: {
      classId: "19c3b7e5-f487-414f-a24f-be2912fb3651",
      className: "SS1",
      subjects: [
        {
          date: "2025-04-25",
          endTime: "10:30",
          formattedDate: "Apr 25, 2025",
          formattedTime: "09:00 - 10:30",
          id: "141d653b-a2aa-4063-8d26-a47fab29d28b",
          invigilators: [
            {
              id: "046fcdf4-45a5-40c7-830c-9204574adfc5",
              name: "Teacher 2",
            },
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
          ],
          startTime: "09:00",
          status: "DRAFT",
          subjectId: "893d0f27-3dbe-4083-944d-f87d15c919be",
          subjectName: "Mathematics",
        },
        {
          date: "2025-04-25",
          endTime: "12:00",
          formattedDate: "Apr 25, 2025",
          formattedTime: "10:30 - 12:00",
          id: "e55e9ac3-26f3-4249-965b-f63faf8f0b74",
          invigilators: [
            {
              id: "046fcdf4-45a5-40c7-830c-9204574adfc5",
              name: "Teacher 2",
            },
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
          ],
          startTime: "10:30",
          status: "DRAFT",
          subjectId: "1cae8636-903e-436e-976d-fc1d11c7e6b8",
          subjectName: "English",
        },
        {
          date: "2025-04-26",
          endTime: "10:30",
          formattedDate: "Apr 26, 2025",
          formattedTime: "09:00 - 10:30",
          id: "329fefd1-a348-4a68-bcf3-f4ece818ca55",
          invigilators: [
            {
              id: "18ba596f-c527-4f9d-941e-3562bb9053ed",
              name: "Teacher 1",
            },
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
          ],
          startTime: "09:00",
          status: "DRAFT",
          subjectId: "98ab2593-dff5-4f17-94b6-6cd85b9a6cc4",
          subjectName: "Chemistry",
        },
        {
          date: "2025-04-26",
          endTime: "12:00",
          formattedDate: "Apr 26, 2025",
          formattedTime: "10:30 - 12:00",
          id: "a5bfd8d0-3201-44d2-82f5-0f1b093b6805",
          invigilators: [
            {
              id: "18ba596f-c527-4f9d-941e-3562bb9053ed",
              name: "Teacher 1",
            },
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
          ],
          startTime: "10:30",
          status: "DRAFT",
          subjectId: "f53d13e1-474f-4e4d-91d5-375d3b189965",
          subjectName: "Maths",
        },
        {
          date: "2025-04-27",
          endTime: "10:30",
          formattedDate: "Apr 27, 2025",
          formattedTime: "09:00 - 10:30",
          id: "33ab1eaa-2f66-46e6-ba6b-6b40cd41a661",
          invigilators: [
            {
              id: "18ba596f-c527-4f9d-941e-3562bb9053ed",
              name: "Teacher 1",
            },
            {
              id: "606ddeb5-b3c1-44c6-9291-31a963eff49f",
              name: "Teacher 5",
            },
          ],
          startTime: "09:00",
          status: "DRAFT",
          subjectId: "d6cb678c-8edf-49d9-b5ac-39ced7fd17e0",
          subjectName: "English",
        },
        {
          date: "2025-04-27",
          endTime: "12:00",
          formattedDate: "Apr 27, 2025",
          formattedTime: "10:30 - 12:00",
          id: "cee9dc40-4d40-49d2-8538-f33f87cbbea8",
          invigilators: [
            {
              id: "046fcdf4-45a5-40c7-830c-9204574adfc5",
              name: "Teacher 2",
            },
            {
              id: "18ba596f-c527-4f9d-941e-3562bb9053ed",
              name: "Teacher 1",
            },
          ],
          startTime: "10:30",
          status: "DRAFT",
          subjectId: "9ca99364-8257-4bbd-9af5-1393c20f8023",
          subjectName: "Chemistry",
        },
        {
          date: "2025-04-28",
          endTime: "10:30",
          formattedDate: "Apr 28, 2025",
          formattedTime: "09:00 - 10:30",
          id: "8593a574-4cbc-4143-968c-d5d251455b3e",
          invigilators: [
            {
              id: "046fcdf4-45a5-40c7-830c-9204574adfc5",
              name: "Teacher 2",
            },
            {
              id: "18ba596f-c527-4f9d-941e-3562bb9053ed",
              name: "Teacher 1",
            },
          ],
          startTime: "09:00",
          status: "DRAFT",
          subjectId: "987bcf1b-a085-4eb0-b23a-fe91be194f62",
          subjectName: "Maths",
        },
      ],
    },
  },
];

const AssessmentTimetableForm = () => {
  const { academicYear } = useCurrentAcademicSession();
  const { data, isLoading } = useAssessmentTimetableStructure();
  const { classLevels, isLoading: isClassLevelLoading } = useClassLevels();
  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");
  
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);
  const [classes, setClasses] = useState<{ className: string; id: string }[]>([]);

  const [timetableClassFilter, setTimetableClassFilter] = useState("");

  const assessmentStructure = data?.find((item) => item.id === structureID);

  const { data: tempAssessments, schoolDays, setData, setDays } = useTempAssessmentTimetableStore();

  const { data: assessmentTable } = useAssessmentTimetable({
    assessmentTimetableStructureId: structureID || "",
  });

  // FETCH AND SET CLASSES THAT ARE TIED TO THE TIMETABLE
  useEffect(() => {
    let tempVal: { className: string; id: string }[] = [];
    if (assessmentStructure && assessmentStructure?.classes?.length > 0) {
      tempVal = assessmentStructure?.classes.map((item) => ({
        className: item.className,
        id: item.className,
      }));
    } else if (classLevels?.length > 0) {
      tempVal = classLevels?.map((item) => ({
        className: item.className,
        id: item.id,
      }));
    }
    if (tempVal && tempVal.length > 0) {
      setTimetableClassFilter(tempVal[0].id);
      setClasses(tempVal);
    }
  }, [classLevels, assessmentStructure?.classes]);

  const [generateTimetable, { loading }] = useMutation(GENERATE_ASSESSMENT_TIMETABLE, {
    onCompleted: (data) => {
      toast.success(data.admin_createAssessmentTimetable.message);
      setData(data.admin_createAssessmentTimetable.data);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_ASSESSMENT_TIMETABLE_STRUCTURE }, { query: GET_ASSESSMENT_TIMETABLE }],
  });

  const form = useForm();

  useEffect(() => {
    if (assessmentTable === null) {
      generateTimetable({
        variables: {
          createAssessmentTimetableInput: {
            assessmentTimetableStructureId: structureID,
            academicSessionId: academicYear?.id,
          },
        },
      });
    } else if (assessmentTable) {
      if (data?.length === 0) {
        setData(assessmentTable);
      }
    }
  }, [assessmentTable]);

  const getNumberOfWeeks = (startDate: string, endDate: string) => {
    const start = moment(startDate);
    const end = moment(endDate);
    return Math.ceil(end.diff(start, "days") / 7);
  };

  const divideDateRangeIntoWeeks = (startDate: string, endDate: string) => {
    const start = moment(startDate).startOf("week");
    const end = moment(endDate).endOf("week");
    const weeks = [];

    const current = start.clone();
    while (current.isBefore(end)) {
      const weekStart = current.clone();
      const weekEnd = moment.min(current.clone().add(6, "days"), end);
      weeks.push({ weekStart: weekStart.format("D MMMM YYYY"), weekEnd: weekEnd.format("D MMMM YYYY") });
      current.add(7, "days");
    }

    return weeks;
  };

  // CURRENT SELECTION
  const classAssessmentTimetable = temp.find((item) => item.classId === timetableClassFilter);

  const weeks = assessmentStructure ? divideDateRangeIntoWeeks("2025-04-25", "2025-04-26") : [];
  // CHANGE THIS
  // const weeks = assessmentStructure ? divideDateRangeIntoWeeks(assessmentStructure.startDate, assessmentStructure.endDate) : [];

  const goToNextWeek = () => {
    if (currentWeekIndex < weeks.length - 1) {
      return setCurrentWeekIndex(currentWeekIndex + 1);
    }
    return setCurrentWeekIndex(currentWeekIndex);
  };

  const goToPreviousWeek = () => {
    if (currentWeekIndex > 0) {
      return setCurrentWeekIndex(currentWeekIndex - 1);
    }
    return setCurrentWeekIndex(currentWeekIndex);
  };
  const getWorkDaysForCurrentWeek = (week: (typeof weeks)[0]) => {
    if (week) {
      const { weekStart, weekEnd } = week;
      const start = moment(weekStart, "D MMMM YYYY");
      const end = moment(weekEnd, "D MMMM YYYY");
      const workDays = [];
      console.log({ week });

      while (start.isSameOrBefore(end)) {
        // if (schoolDays.includes(start.format("dddd"))) {
        workDays.push({ date: start.format("D MMMM YYYY"), day: start.format("dddd") });
        // }
        start.add(1, "day");
      }

      return workDays;
    }
    return [];
  };

  const workDays = getWorkDaysForCurrentWeek(weeks[currentWeekIndex]);

  const time = Array.from(
    new Set(
      temp[0].timetable.subjects?.map(
        (period) => `${moment(period.startTime, "HH:mm").format("hh:mma")} - ${moment(period.endTime, "HH:mm").format("hh:mma")}`,
      ),
    ),
  );
  // CHANGE THIS
  // const time = Array.from(
  //   new Set(
  //     assessmentTable
  //       ?.filter((item) => item.date === assessmentStructure?.startDate)
  //       .map(
  //         (period) =>
  //           `${moment(period.startTime, "HH:mm").format("hh:mma")} - ${moment(period.endTime, "HH:mm").format("hh:mma")}`,
  //       ),
  //   ),
  // );

  // UPDATE GENERATED TIMETABLE
  const [editTimetable] = useMutation(UPDATE_ASSESSMENT_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.admin_updateAssessmentTimetable.status === "success") {
        toast.success(data?.admin_updateAssessmentTimetable?.message);
        return;
      }
      toast.error(data?.admin_updateAssessmentTimetable?.message);
    },
    onError: (err) => {
      console.log(err.message);
      toast.error(err.message);
    },
    refetchQueries: [{ query: GENERATE_ASSESSMENT_TIMETABLE }],
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2 bg-white">
          <p className="font-medium flex-1 text-xs text-black">Class:</p>
          <div className="flex gap-2">
            {classes &&
              classes?.map((item, i) => (
                <Button
                  key={i}
                  onClick={() => setTimetableClassFilter(item.id)}
                  className={cn(
                    "block h-auto rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black",
                    timetableClassFilter === item.id && "bg-primary-blue-300 text-white",
                  )}
                >
                  {item.className}
                </Button>
              ))}
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="p-6 rounded-[20px] border border-grey-100 shadow-sm bg-white space-y-6 ">
          <div className="flex justify-between gap-4 items-center">
            <p className="font-bold text-black ">Timetable structure</p>
            <EditAssessmentTimetableStructure timetableStructureId={structureID || ""} />
          </div>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-black">Assessment Dates</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data &&
                  `${moment(assessmentStructure?.startDate).format("D MMMM YYYY")} - ${moment(assessmentStructure?.endDate).format("D MMMM YYYY")}`}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Assessment Timeframe Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data &&
                  `${assessmentStructure?.startTime ? moment(assessmentStructure?.startTime, "HH:mm").format("hh:mm A") : ""} - ${assessmentStructure?.endTime ? moment(assessmentStructure?.endTime, "HH:mm").format("hh:mm A") : ""}`}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Number of Subject Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {assessmentStructure?.numberOfSubjectsPerDay || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Time Allocation</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {assessmentStructure?.timeAllocationPerSubject || "00:00"}
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-medium text-black">{`Week ${currentWeekIndex + 1} (${weeks?.[currentWeekIndex]?.weekStart || ""} - ${weeks?.[currentWeekIndex]?.weekEnd || ""})`}</p>
            <div className="flex items-center gap-2">
              <ArrowLeft2 color="#8999A9" size={16} onClick={goToPreviousWeek} />
              <p className="flex gap-2 items-center">
                <Calendar color="#8999A9" size={16} /> Week {currentWeekIndex + 1}
              </p>
              <ArrowRight2 color="#8999A9" size={16} onClick={goToNextWeek} />
            </div>
          </div>
          <FormProvider {...form}>
            <form action="">
              <div className="py-7 px-6 bg-grey-200 border border-grey-100 rounded-[20px]">
                <div className="rounded-[10px] bg-white">
                  <div
                    className="grid grid-cols-6 bg-grey-100 rounded-[10px]"
                    style={{ gridTemplateColumns: `repeat(${workDays?.length + 1}, 1fr)` }}
                  >
                    <div aria-description="time period"></div>
                    {workDays?.map((day, i) => (
                      <div className="py-3" key={i}>
                        <p className="text-center  font-bold text-sm uppercase text-grey-500">{day.day}</p>
                        {day && (
                          <div className="text-center text-sm font-bold text-black">{moment(day.date).format("D/M/yyyy")}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div
                    className="bg-grey-100 grid grid-cols-6"
                    style={{ gridTemplateColumns: `repeat(${workDays?.length + 1}, 1fr)` }}
                  >
                    <div
                      className="border grid gap-y-3"
                      style={{
                        gridTemplateRows: `repeat(${time?.length}, 1fr}`,
                      }}
                    >
                      {time?.map((item) => (
                        <div className="py-3 flex items-center justify-center" key={item}>
                          <p className="text-center font-bold text-sm text-black">{item}</p>
                        </div>
                      ))}
                    </div>
                    {workDays?.map((work) => (
                      <div className="py-3 bg-white px-4 space-y-3" key={work.date}>
                        {classAssessmentTimetable?.timetable?.subjects
                          ?.filter((period) => moment(period.date).format("D MMMM YYYY") === work.date)
                          .map((per) => (
                            <TeacherSubjectSelector
                              key={per?.id}
                              {...per}
                              currentClass={classAssessmentTimetable?.classId}
                              editTimetable={editTimetable}
                            />
                          ))}
                      </div>
                    ))}
                    {/* {workDays?.map((work) => (
                  <div className="py-3 bg-white px-4 space-y-3" key={work.date}>
                    {assessmentTable
                      ?.filter((period) => moment(period.date).format("D MMMM YYYY") === work.date)
                      .map((per) => <TeacherSubjectSelector key={per.id} {...per} />)}
                  </div>
                ))} */}
                  </div>
                </div>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
};

type Timetable = (typeof temp)[0]["timetable"]["subjects"][0];
interface Props extends Timetable {
  editTimetable: (
    options?: MutationFunctionOptions<any, OperationVariables, DefaultContext, ApolloCache<any>> | undefined,
  ) => Promise<any>;
  currentClass: string;
}

function TeacherSubjectSelector({
  subjectId,
  invigilators,
  subjectName,
  date,
  endTime,
  id,
  startTime,
  status,
  currentClass,
  editTimetable,
}: Props) {
  const [data, setData] = useState(() => ({
    timetableId: "",
    updates: {
      classLevelId: "",
      date,
      endTime,
      startTime,
      status,
      subjectId,
      teacherId: invigilators?.[0].id || "",
    },
  }));

  const { data: schoolSubject } = useSchoolSubjects();

  function updateColumn(data: { [key: string]: string | string[] }) {
    editTimetable({
      variables: {
        editTimetableInput: {
          timetableId: null,
          updates: {
            classLevelId: currentClass,
            date,
            endTime: endTime,
            invigilatorIds: invigilators?.[0],
            startTime: startTime,
            status: "DRAFT",
            subjectId: subjectId,
            ...data,
          },
        },
      },
    });
  }

  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2">
      <Select
        value={data.updates.subjectId}
        onValueChange={(val) => {
          setData({ ...data, updates: { ...data.updates, subjectId: val } });
          updateColumn({ subjectId: val });
        }}
      >
        <SelectTrigger className="font-bold text-sm text-black border-none">
          <SelectValue placeholder="Subject" />
        </SelectTrigger>
        <SelectContent>
          {schoolSubject?.map((subject) => (
            <SelectItem value={subject.id} key={subject.id}>
              {subject.subjectName || ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={data.updates.teacherId}
        onValueChange={(val) => {
          setData({ ...data, updates: { ...data.updates, teacherId: val } });
          updateColumn({ invigilatorIds: [val] });
        }}
      >
        <SelectTrigger className="text-xs text-grey-500 w-fit border-[#F2F5F899]">
          <SelectValue placeholder="Invigilator" />
        </SelectTrigger>
        <SelectContent>
          {invigilators?.map((teacher) => (
            <SelectItem key={teacher.id} value={teacher.id}>
              {teacher.name || ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default AssessmentTimetableForm;
