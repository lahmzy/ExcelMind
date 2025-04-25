"use client";

import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { EDIT_TIMETABLE, GENERATE_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { GET_TIMETABLE_QUERY, useAdminTimetables } from "@/hooks/graphql/queries/admin/academics/timetable/useAdminTimetable";
import {
  TimetableStructureQueryData,
  useTimetableStructures,
} from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableStructure";
import { ClassLevel, useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { CLASS_MATCH, sortTableByDaysOfTheWeek } from "@/lib/utils";
import { IPeriod, useTempTimetableStore } from "@/store/admin-tempTimetable-store";
import { ApolloCache, DefaultContext, MutationFunctionOptions, OperationVariables, useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit2, Information } from "iconsax-react";
import { Loader2 } from "lucide-react";
import moment from "moment";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import EditTimetableStructure from "./EditTimetableStructure";

const FormSchema = z.object({
  timetables: z.array(
    z.object({
      timetableId: z.string().optional(),
      days: z
        .array(
          z.object({
            id: z.string(),
            periods: z.array(
              z
                .object({
                  endTime: z.string().nullish(),
                  id: z.string(),
                  isFreePeriod: z.boolean().nullish(),
                  startTime: z.string().nullish(),
                  subjectId: z.string().optional().nullish(),
                  teacherId: z.string().optional().nullish(),
                })
                .optional(),
            ),
          }),
        )
        .optional(),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

// function sortTableByDaysOfTheWeek(data: TimetableResultData["days"]) {
//   const sortedDays = [...data].sort((a: TimetableResultData["days"][0], b: TimetableResultData["days"][0]) => {
//     const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
//     return daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase());
//   });
//   return sortedDays;
// }

function getDuration(endTime: string, startTime: string) {
  const duration = moment.duration(moment(endTime, "HH:mm").diff(moment(startTime, "HH:mm"))).asMinutes();
  return duration >= 60 ? `${Math.floor(duration / 60)} hours` : `${duration} minutes`;
}

const CreateTimetableForm = () => {
  const [selectedArm, setSelectedArm] = useState("");
  const { academicYear } = useCurrentAcademicSession();
  const [currentClass, setCurrentClass] = useState<ClassLevel | null>(null);
  const [currentStructure, setCurrentStructure] = useState<TimetableStructureQueryData>();
  const router = useRouter();

  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");
  const classId = searchParams.get("class");

  const { classLevels, isLoading: classesLoading } = useClassLevels();
  const { data, isLoading, refetch } = useTimetableStructures();
  const {
    setDays,
    schoolDays,
    updateTimetableIds,
    timetableIds,
    setLoading,
    loading: isEditing,
    clearAll,
  } = useTempTimetableStore();

  useEffect(() => {
    refetch();
  }, []);

  useEffect(() => {
    if (data && structureID) {
      setCurrentStructure(data?.find((item) => item.id === structureID));
    }
  }, [data, structureID]);

  const { data: timetable, isLoading: isFetchingTimetable } = useAdminTimetables({
    timetableStructureId: structureID as string,
    classArmId: selectedArm,
  });

  useEffect(() => {
    if (classLevels) {
      if (classId) {
        setCurrentClass(classLevels.find((item) => item.id === classId) || null);
      }
    }
  }, [classId, structureID, classLevels?.length]);

  useEffect(() => {
    // set default class arm
    if (currentClass) {
      setSelectedArm(currentClass.classArms?.[0].id || "");
    }
  }, [currentClass?.id]);

  const currentTimetable = (timetable && timetable?.[0]) || null;

  const timePeriods =
    (timetable &&
      timetable?.[0]?.days?.[0]?.periods
        .map((val) => ({
          startTime: moment(val.startTime, "HH:mm"),
          endTime: moment(val.endTime, "HH:mm"),
          formatted: `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
        }))
        .sort((a, b) => a.startTime.diff(b.startTime))
        .map((val) => val.formatted)) ||
    [];

  const form = useForm<FormType>({
    defaultValues: {
      timetables: [],
    },
    resolver: zodResolver(FormSchema),
  });

  // GENERATING NEW TIMETABLE
  const [generateTimetable, { loading }] = useMutation(GENERATE_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.createTimetable.status !== "success") {
        toast.error(data?.createTimetable.message);
        return;
      }
      toast.success(data.createTimetable.message);
      const responseData = data?.createTimetable?.data?.[0];
      const val = {
        timetableId: responseData.id,
        days: sortTableByDaysOfTheWeek(responseData.days)?.map((day) => ({
          id: day.id,
          periods: day.periods.map((period) => ({
            endTime: period.endTime,
            id: period.id,
            isFreePeriod: period.isFreePeriod,
            startTime: period.startTime,
            subjectId: period.subjectId,
            teacherId: period.teacher?.id || "",
          })),
        })),
      };

      updateTimetableIds(val.timetableId);
      setDays(responseData?.days?.flatMap((item: any) => item.day));
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [
      {
        query: GET_TIMETABLE_QUERY,
        variables: {
          input: {
            timetableStructureId: structureID as string,
            classArmId: selectedArm,
          },
        },
      },
    ],
  });

  useEffect(() => {
    if (isFetchingTimetable) return;

    if (timetable && timetable.length > 0) {
      const shortened = timetable?.[0];
      updateTimetableIds(shortened.id);
      const val = {
        timetableId: shortened?.id,
        days: sortTableByDaysOfTheWeek(shortened?.days)?.map((day) => ({
          id: day.id,
          periods: day.periods.map((period) => ({
            endTime: period.endTime,
            id: period.id,
            isFreePeriod: period.isFreePeriod,
            startTime: period.startTime,
            subjectId: period.subjectId,
            teacherId: period.teacher?.id || "",
          })),
        })),
      };
      setDays(sortTableByDaysOfTheWeek(shortened?.days)?.flatMap((item: any) => item.day));
    } else {
      if (academicYear?.id && currentClass?.id && selectedArm && structureID) {
        generateTimetable({
          variables: {
            createTimetableInput: {
              academicSessionId: academicYear?.id,
              parentClassLevelId: currentClass?.id,
              classArmId: selectedArm,
              timetableStructureId: structureID,
              isForAllArms: false,
            },
          },
        });
      }
    }
  }, [timetable, selectedArm, classLevels, isFetchingTimetable]);

  // UPDATE GENERATED TIMETABLE
  const [editTimetable, { loading: editLoading }] = useMutation(EDIT_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.editTimetable.status === "success") {
        return;
      }
      toast.error(data?.editTimetable?.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  async function submit(e: React.MouseEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const results = await Promise.allSettled(
        timetableIds
          .filter((item) => item)
          .map((item) =>
            editTimetable({
              variables: {
                editTimetableInput: { id: item, status: "SUBMITTED" },
              },
            }),
          ),
      );

      results.forEach((result, index) => {
        if (result.status !== "fulfilled") {
          console.error(`Failed to edit timetable with ID ${timetableIds[index]}:`, result.reason);
          return;
        }
      });

      toast.success("Attendance updated successfully");

      if (results.length === timetableIds.length) {
        router.push("/admin/academic/timetable");
        clearAll();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (isLoading || classesLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-14 w-full bg-white" />
        <Skeleton className="h-36 w-full bg-white" />
        <Skeleton className="h-96 w-full bg-white" />
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="space-y-0.5 flex gap-3 items-center bg-[#E1F8F9] p-3 rounded-[10px]">
          <Information size={16} color="#08CCD5" />
          <p className="font-medium text-sm tracking-[0%] text-black">
            Switch between class arms to ensure subject teachers are assigned for each arm.
          </p>
        </div>
        <CustomSelect
          wrapperClassName="bg-white"
          label={`Class: ${CLASS_MATCH[currentClass?.className || ""] || ""}`}
          options={
            currentClass?.classArms?.map((item) => ({
              label: item.classArmName,
              value: item.id,
            })) || []
          }
          onChange={(e) => setSelectedArm(e.target.value)}
          value={selectedArm}
        />
      </div>
      <div className="space-y-8">
        <div className="p-6 rounded-[20px] border border-grey-100 shadow-sm bg-white space-y-6 ">
          <div className="flex justify-between gap-4 items-center">
            <p className="font-bold text-black ">Timetable structure</p>
            <EditTimetableStructure selectedClassId={structureID || ""}>
              <Button className="flex gap-2 px-4 py-2.5 rounded-[5px] bg-white border border-grey-200 font-medium text-[#094989]">
                <Edit2 size={16} color="#094989" /> Edit Structure
              </Button>
            </EditTimetableStructure>
          </div>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-black">School Days Per Week</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {currentStructure?.schoolDays?.length || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Total Periods Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {currentStructure?.totalPeriodsPerDay || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Period Duration</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {currentStructure?.schoolActivitiesEndTime
                  ? getDuration(currentStructure?.schoolActivitiesEndTime, currentStructure?.schoolActivitiesStartTime)
                  : "00:00"}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Lunch Break</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black space-x-1">
                {currentStructure?.breakPeriods?.map((item, i) => <span key={i}>{`${item.startTime} - ${item.endTime}`}</span>) ||
                  0}
              </p>
            </div>
          </div>
        </div>
        <ScrollArea className="">
          {/* <FormProvider {...form}> */}
          <form id="timetable-form" onSubmit={submit} className="min-w-[1200px]">
            <div className="py-7 px-6 bg-grey-200 border border-grey-100 rounded-[20px]">
              <div className="rounded-[10px] bg-white">
                <div className="grid grid-cols-6 bg-grey-100 rounded-[10px]">
                  <div className="py-3" role="time column">
                    <p className="text-center font-bold text-sm uppercase text-black"></p>
                  </div>
                  {schoolDays?.map((day, i) => (
                    <div className="py-3 " key={i}>
                      <p className="text-center font-bold text-sm uppercase text-black">{day}</p>
                    </div>
                  ))}
                </div>
                {isLoading || loading || isFetchingTimetable || isEditing ? (
                  <div className="grid-cols-6 gap-4 grid pt-10">
                    {[...Array(42)].fill("i").map((_, i) => (
                      <Skeleton key={`skeleton-${i}`} className="h-28  w-full" />
                    ))}
                  </div>
                ) : (
                  <div className="bg-grey-100 grid grid-cols-6">
                    <div
                      className="border grid"
                      style={{
                        gridTemplateRows: `repeat(${timePeriods?.length}, 1fr}`,
                      }}
                    >
                      {timePeriods.map((item) => (
                        <div className="py-3 flex items-center justify-center" key={item}>
                          <p className="text-center font-bold text-sm text-black">{item}</p>
                        </div>
                      ))}
                    </div>

                    {!isFetchingTimetable &&
                      currentTimetable &&
                      sortTableByDaysOfTheWeek(currentTimetable?.days || [])?.map((day, i) => (
                        <div className="" key={day.id}>
                          {[...day?.periods]
                            ?.sort((a, b) => moment(a.startTime, "HH:mm").diff(moment(b.startTime, "HH:mm")))
                            .map((period, index) => (
                              <div className="py-3 bg-white px-4" key={index + 1}>
                                <TeacherSubjectSelector
                                  valueIndex={0}
                                  dayIndex={i}
                                  periodIndex={index}
                                  dayId={day.id}
                                  periodId={period.id}
                                  editTimetable={editTimetable}
                                  isEditing={isEditing}
                                  {...period}
                                  timetableId={currentTimetable.id}
                                />
                              </div>
                            ))}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </form>
          {/* </FormProvider> */}

          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
};

export default CreateTimetableForm;

interface SelectorProps extends IPeriod {
  dayIndex: number;
  periodIndex: number;
  dayId: string;
  periodId: string;
  timetableId: string;
  valueIndex: number;
  isEditing: boolean;
  editTimetable: (
    options?: MutationFunctionOptions<any, OperationVariables, DefaultContext, ApolloCache<any>> | undefined,
  ) => Promise<any>;
}

function TeacherSubjectSelector({
  subjectId,
  dayId,
  periodId,
  timetableId,
  editTimetable,
  dayIndex,
  periodIndex,
  valueIndex,
  isEditing,
  teacher,
  ...rest
}: SelectorProps) {
  // const form = useFormContext<FormType>();

  // init state from subject prop or form values
  const [fieldValues, setFieldValues] = useState(() => ({
    teacherId: teacher?.id || "",
    subjectId: subjectId || "",
  }));

  const { data: schoolSubjects, isLoading } = useSchoolSubjects();

  const { data: allTeachers, isLoading: isTeachersLoading } = useTeachers();

  const { data: teachers } = useTeachers({ subjectIds: fieldValues.subjectId ? [fieldValues.subjectId] : [] });

  function updateColumn(data: { [key: string]: string }) {
    editTimetable({
      variables: {
        editTimetableInput: {
          id: timetableId,
          status: "DRAFT",
          days: [
            {
              id: dayId,
              periods: [
                {
                  endTime: rest.endTime,
                  id: periodId,
                  isFreePeriod: rest.subject?.id || data?.subjectId || teacher?.id || data.teacherId ? false : rest.isFreePeriod,
                  startTime: rest.startTime,
                  subjectId: rest.subject?.id,
                  teacherId: teacher?.id,
                  ...data,
                },
              ],
            },
          ],
        },
      },
    });
  }

  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2">
      <div className="flex">
        <Select
          key={Date.now() + dayIndex + periodIndex}
          value={fieldValues.subjectId || ""}
          onValueChange={(val) => {
            setFieldValues({ ...fieldValues, subjectId: val });
            updateColumn({ subjectId: val });
          }}
        >
          <SelectTrigger className="font-bold text-sm text-black border-none">
            <SelectValue placeholder="Select Subject" />
          </SelectTrigger>

          <SelectContent>
            {schoolSubjects &&
              schoolSubjects?.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.subjectName}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {/* <FormField
          name={`timetables.${valueIndex}.days.${dayIndex}.periods.${periodIndex}.subjectId`}
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <
              <FormMessage />
            </FormItem>
          )}
        /> */}
        {(isEditing || isLoading) && <Loader2 size={12} className="animate-spin" />}
      </div>
      <div className="flex">
        <Select
          key={Date.now() + dayIndex + periodIndex + 1}
          value={fieldValues.teacherId || ""}
          onValueChange={(val) => {
            setFieldValues({ ...fieldValues, teacherId: val });
            updateColumn({ teacherId: val });
          }}
        >
          <SelectTrigger className="text-xs text-grey-500 border-[#F2F5F899]">
            <SelectValue placeholder="Select Teacher" />
          </SelectTrigger>
          <SelectContent>
            {teachers?.length > 0
              ? teachers?.map((item, i) => (
                  <SelectItem key={i} value={item.id}>
                    {item.fullName}
                  </SelectItem>
                ))
              : allTeachers?.map((teacher, i) => (
                  <SelectItem key={i} value={teacher?.id}>
                    {teacher?.fullName}
                  </SelectItem>
                ))}
          </SelectContent>
        </Select>
        {/* <FormField
          name={`timetables.${valueIndex}.days.${dayIndex}.periods.${periodIndex}.teacherId`}
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <Select
                key={Date.now() + dayIndex + periodIndex + 1}
                {...field}
                value={field.value || ""}
                onValueChange={(val) => {
                  field.onChange(val);
                  updateColumn({ teacherId: val });
                }}
              >
                <FormControl>
                  <SelectTrigger className="text-xs text-grey-500 border-[#F2F5F899]">
                    <SelectValue placeholder="Select Teacher" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {teachers?.length > 0
                    ? teachers?.map((item, i) => (
                        <SelectItem key={i} value={item.id}>
                          {item.fullName}
                        </SelectItem>
                      ))
                    : allTeachers?.map((teacher, i) => (
                        <SelectItem key={i} value={teacher?.id}>
                          {teacher?.fullName}
                        </SelectItem>
                      ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        /> */}
        {(isEditing || isTeachersLoading) && <Loader2 size={12} className="animate-spin" />}
      </div>
    </div>
  );
}
