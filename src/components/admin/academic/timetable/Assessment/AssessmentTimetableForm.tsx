"use client";

import { formatClassName } from "@/components/admin/setup-forms/ClassForm";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { GENERATE_ASSESSMENT_TIMETABLE, UPDATE_ASSESSMENT_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import useAssessmentTimetable, {
  GET_ASSESSMENT_TIMETABLE,
  ResponseData,
} from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import {
  GET_ASSESSMENT_TIMETABLE_STRUCTURE,
  useAssessmentTimetableStructure,
} from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetableStructure";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { CLASS_MATCH, cn } from "@/lib/utils";
import { ApolloCache, DefaultContext, MutationFunctionOptions, OperationVariables, useMutation } from "@apollo/client";
import { ArrowLeft2, ArrowRight2, Calendar } from "iconsax-react";
import { Loader2 } from "lucide-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import EditAssessmentTimetableStructure from "./EditAssessmentTimetableStructure";

const AssessmentTimetableForm = () => {
  const { academicYear } = useCurrentAcademicSession();
  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");

  const { data, isLoading, refetch: refetchAssessmentStructure } = useAssessmentTimetableStructure();

  const { classLevels, isLoading: isClassLevelLoading } = useClassWithArms();

  const assessmentStructure = data?.find((item) => item.id === structureID);

  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);

  const [classes, setClasses] = useState<{ className: string; id: string }[]>([]);

  const [timetableClassFilter, setTimetableClassFilter] = useState("");

  const {
    data: assessmentTimetable,
    loading: isTimetableFetching,
    refetch,
  } = useAssessmentTimetable({
    assessmentTimetableStructureId: structureID || "",
  });

  useEffect(() => {
    refetchAssessmentStructure();
  }, []);

  // FETCH AND SET CLASSES THAT ARE TIED TO THE TIMETABLE
  useEffect(() => {
    let tempVal: { className: string; id: string }[] = [];
    if (assessmentStructure && assessmentStructure?.classes?.length > 0) {
      tempVal = assessmentStructure?.classes.map((item) => ({
        className: item.className,
        id: classLevels?.find((cls) => formatClassName(cls.className) === item.className)?.id || "",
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
  }, [classLevels?.length, assessmentStructure?.classes]);

  const [generateTimetable, { loading }] = useMutation(GENERATE_ASSESSMENT_TIMETABLE, {
    onCompleted: (data) => {
      if (data.admin_createAssessmentTimetable.status === "success") {
        toast.success(data.admin_createAssessmentTimetable.message);
        return;
      }
      toast.error(data.admin_createAssessmentTimetable.message);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [
      { query: GET_ASSESSMENT_TIMETABLE_STRUCTURE },
      {
        query: GET_ASSESSMENT_TIMETABLE,
        variables: {
          filter: {
            assessmentTimetableStructureId: structureID,
          },
        },
      },
    ],
  });

  useEffect(() => {
    if (!isTimetableFetching && !assessmentTimetable) {
      if (academicYear?.id) {
        generateTimetable({
          variables: {
            createAssessmentTimetableInput: {
              assessmentTimetableStructureId: structureID,
              academicSessionId: academicYear?.id,
            },
          },
        });
      }
    }
  }, [assessmentTimetable, isTimetableFetching, assessmentStructure, academicYear, structureID]);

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

  // CURRENT TIMETABLE SELECTION
  const classAssessmentTimetable = assessmentTimetable?.find((item) => item.classId === timetableClassFilter);

  // TIMETABLE WEEKS
  const weeks = assessmentStructure ? divideDateRangeIntoWeeks(assessmentStructure.startDate, assessmentStructure.endDate) : [];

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

  const getDaysInCurrentWeek = (week: (typeof weeks)[0]) => {
    if (week) {
      const { weekStart, weekEnd } = week;
      const start = moment(weekStart, "D MMMM YYYY");
      const end = moment(weekEnd, "D MMMM YYYY");
      const daysInWeek = [];
      while (start.isSameOrBefore(end)) {
        // if (schoolDays.includes(start.format("dddd"))) {
        daysInWeek.push({ date: start.format("D MMMM YYYY"), day: start.format("dddd") });
        // }
        start.add(1, "day");
      }

      return daysInWeek;
    }
    return [];
  };

  const daysInWeek = getDaysInCurrentWeek(weeks[currentWeekIndex]);

  // GENERATE TIME PERIOD
  const time = Array.from(
    new Set(
      assessmentTimetable?.[0]?.timetable?.subjects.flatMap(
        (period) => `${moment(period.startTime, "HH:mm").format("hh:mma")} - ${moment(period.endTime, "HH:mm").format("hh:mma")}`,
      ),
    ),
  );

  // UPDATE GENERATED TIMETABLE
  const [editTimetable] = useMutation(UPDATE_ASSESSMENT_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.admin_updateAssessmentTimetable.status === "success") {
        toast.success(data?.admin_updateAssessmentTimetable?.message);
        refetch();
        return;
      }
      toast.error(data?.admin_updateAssessmentTimetable?.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2 bg-white">
          <p className="font-medium flex-1 text-xs text-black">Class:</p>
          <div className="flex flex-wrap gap-2 p-1">
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              classes &&
              classes?.map((item, i) => (
                <Button
                  key={i}
                  onClick={() => setTimetableClassFilter(item.id)}
                  className={cn(
                    "block h-auto rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black",
                    timetableClassFilter === item.id && "bg-primary-blue-300 text-white",
                  )}
                >
                  {CLASS_MATCH[item.className]}
                </Button>
              ))
            )}
          </div>
        </div>
      </div>
      <div className="space-y-8">
        {isClassLevelLoading || isLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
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
        )}
        {loading ? (
          <Loader2 className="animate-spin" />
        ) : (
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
            <div>
              <div>
                {isTimetableFetching ? (
                  <div className="grid-cols-6 gap-4 grid pt-10">
                    {[...Array(42)].fill("i").map((_, i) => (
                      <Skeleton key={`skeleton-${i}`} className="h-28 bg-white w-full" />
                    ))}
                  </div>
                ) : (
                  <ScrollArea>
                    <div className="py-7 px-6 bg-grey-200 border border-grey-100 rounded-[20px]">
                      <div className="rounded-[10px] bg-white">
                        <div
                          className="grid  bg-grey-100 rounded-[10px] border border-grey-200 "
                          style={{ gridTemplateColumns: `repeat(${daysInWeek?.length + 1}, 1fr)` }}
                        >
                          {/* TIME COLUMN HEADER */}
                          <div aria-description="time period" className="w-[148px]"></div>
                          {/* SUBJECT COLUMN HEADER */}
                          {daysInWeek?.map((day, i) => (
                            <div className="py-3" key={i}>
                              <p className="text-center w-[148px]  font-bold text-sm uppercase text-grey-500 px-4">{day.day}</p>
                              {day && (
                                <div className="text-center text-sm font-bold text-black w-[148px] px-4">
                                  {moment(day.date).format("D/M/yyyy")}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        <div
                          className="bg-grey-100 grid"
                          style={{ gridTemplateColumns: `repeat(${daysInWeek?.length + 1}, 1fr)` }}
                        >
                          {/* TIME COLUMN */}
                          <div
                            className="border grid gap-y-3"
                            style={{
                              gridTemplateRows: `repeat(${time?.length}, 1fr}`,
                            }}
                          >
                            {time?.map((item) => (
                              <div className="py-3 flex items-center justify-center w-[148px]" key={item}>
                                <p className="text-center font-bold text-sm text-black">{item}</p>
                              </div>
                            ))}
                          </div>
                          {/* SUBJECTS COLUMN */}
                          {daysInWeek?.map((work) => {
                            return (
                              <div className="py-3 bg-white px-4 space-y-3 " key={work.date}>
                                {classAssessmentTimetable?.timetable?.subjects
                                  ?.filter((period) => moment(period.date).isSame(moment(work.date, "D MMMM YYYY"), "day"))
                                  .map((per, i) => {
                                    return (
                                      <TeacherSubjectSelector
                                        key={i}
                                        {...per}
                                        currentClass={classAssessmentTimetable?.classId}
                                        editTimetable={editTimetable}
                                      />
                                    );
                                  })}
                                {classAssessmentTimetable?.timetable?.subjects?.every(
                                  (period) => !moment(period.date).isSame(moment(work.date, "D MMMM YYYY"), "day"),
                                ) && <div className="text-center text-grey-500 w-[148px]"></div>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

type Timetable = ResponseData["timetable"]["subjects"][0];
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
  startTime,
  status,
  currentClass,
  timetableId,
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
      teacherId: invigilators?.[0]?.id || "",
    },
  }));

  const { data: schoolSubject } = useSchoolSubjects();
  const { data: teachers } = useTeachers();

  const uniqueInvigilators = Array.from(new Set([...invigilators.map((item) => item?.id), ...teachers?.map((item) => item?.id)]));

  const filteredInvigilators = uniqueInvigilators
    ?.map((item) => teachers.find((teacher) => teacher?.id === item))
    .filter((item) => item && item.id !== "" && item.fullName !== "")
    .map((inv) => ({ id: inv?.id || "", name: inv?.fullName || "" }));

  function updateColumn(data: { [key: string]: string | string[] }) {
    editTimetable({
      variables: {
        updates: {
          data: [
            {
              classLevelId: currentClass,
              date,
              endTime,
              id: timetableId,
              invigilatorIds: [invigilators?.[0].id],
              startTime: startTime,
              subjectId: subjectId,
              status: "SUBMITTED",
              ...data,
            },
          ],
        },
      },
    });
  }

  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2  w-[148px] ">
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
            <SelectItem value={subject?.id} key={subject?.id}>
              {subject?.subjectName || ""}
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
        <SelectTrigger className="text-xs text-grey-500 w-full border-[#F2F5F899]">
          <SelectValue placeholder="Invigilator" />
        </SelectTrigger>
        <SelectContent>
          {filteredInvigilators?.map((teacher) => (
            <SelectItem key={teacher?.id} value={teacher?.id}>
              {teacher?.name || ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default AssessmentTimetableForm;
