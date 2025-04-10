"use client";

import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { EDIT_TIMETABLE, GENERATE_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { useAdminTimetables } from "@/hooks/graphql/queries/admin/useAdminTimetable";
import { ClassLevel, useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/useTimetableStructure";
import { Period, useTempTimetableStore } from "@/store/admin-tempTimetable-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit2, Information } from "iconsax-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import EditTimetableStructure from "./EditTimetableStructure";

const FormSchema = z.object({
  timetables: z.array(
    z.object({
      days: z.array(
        z.object({
          id: z.string(),
          periods: z.array(
            z.object({
              endTime: z.string(),
              id: z.string(),
              isFreePeriod: z.boolean(),
              startTime: z.string(),
              subjectId: z.string().optional(),
              teacherId: z.string().optional(),
            }),
          ),
        }),
      ),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;
const CreateTimetableForm = () => {
  const [selectedArm, setSelectedArm] = useState("");
  const { academicYear } = useCurrentAcademicSession();
  const [currentClass, setCurrentClass] = useState<ClassLevel | null>(null);

  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");
  const classId = searchParams.get("class");

  const { classLevels, isLoading: classesLoading } = useClassLevels();
  const { data, isLoading } = useTimetableStructures();
  const { setData, setDays, data: tempData, schoolDays } = useTempTimetableStore();

  const currentStructure = data?.find((item) => item.id === structureID);

  const { data: timetable, isLoading: isFetchingTimetable } = useAdminTimetables({
    timetableStructureId: structureID as string,
    classLevelId: selectedArm, //classlevelid only works with arm id. actual class id does not work
    // classArmId: selectedArm,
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

  // const timePeriods =
  //   (timetable &&
  //     timetable?.[0]?.days?.[0]?.periods.flatMap(
  //       (val) => `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
  //     )) ||
  //   [];
  const timePeriods =
    (tempData &&
      tempData
        ?.find((item) => item.armId === selectedArm)
        ?.data?.days?.[0]?.periods.flatMap(
          (val) => `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
        )) ||
    [];

  const form = useForm<FormType>({
    defaultValues: {
      timetables: [],
    },
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    if (tempData) {
      const val = tempData
        .filter((item) => item.data?.days)
        .map((item) => ({
          days:
            item.data?.days?.map((day) => ({
              id: day.id,
              periods: day.periods.map((period) => ({
                endTime: period.endTime,
                id: period.id,
                isFreePeriod: period.isFreePeriod,
                startTime: period.startTime,
                subjectId: period.subjectId,
                teacherId: period.teacher?.id || "",
              })),
            })) || [],
        }));
      form.setValue("timetables", val);
    }
  }, [tempData]);

  // GENERATING NEW TIMETABLE
  const [generateTimetable, { loading }] = useMutation(GENERATE_TIMETABLE, {
    onCompleted: (data) => {
      toast.success(data.createTimetable.message);
      setData({
        armId: selectedArm,
        data: {
          days: data.createTimetable.data?.[0]?.days,
          id: data.createTimetable.data?.[0]?.id,
          status: data.createTimetable.data?.[0]?.status,
        },
      });
      setDays(data.createTimetable.data[0].days.flatMap((item: any) => item.day));
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  useEffect(() => {
    // if timetable does not exist generate one
    if (!timetable) {
      if (academicYear?.id && structureID && selectedArm && currentClass?.id) {
        if (tempData) {
          if (tempData?.findIndex((item) => item.armId === selectedArm) === -1) {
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
        } else {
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
    } else {
      console.log({ timetable });
      //set temp values from fetched timetables
    }
  }, [timetable, selectedArm, classLevels]);

  function getDuration(endTime: string, startTime: string) {
    const duration = moment.duration(moment(endTime, "HH:mm").diff(moment(startTime, "HH:mm"))).asMinutes();
    return duration >= 60 ? `${Math.floor(duration / 60)} hours` : `${duration} minutes`;
  }

  // UPDATE GENERATED TIMETABLE
  const [editTimetable, { loading: editTimetableIsPending }] = useMutation(EDIT_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.editTimetable.status === "success") {
        console.log(data?.editTimetable?.data);
        toast.success(data?.editTimetable?.message);
        // router.push("/admin/academic/timetable")
        return;
      }
      toast.error(data?.editTimetable?.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
    refetchQueries: [{ query: GENERATE_TIMETABLE }],
  });

  function submit(val: FormType) {
    const timetable = tempData?.find((item) => item?.armId === selectedArm);
    if (!timetable) {
      toast.error("Could not find timetable");
      return;
    }
    val.timetables
      .filter((item) => item)
      ?.map((item, index) => {
        console.log(index);
        editTimetable({
          variables: {
            editTimetableInput: { id: tempData?.[index]?.data?.id, status: "SUBMITTED", days: item.days },
          },
        });
      });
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
          label={`Class: ${currentClass?.className || ""}`}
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
        <FormProvider {...form}>
          <form id="timetable-form" onSubmit={form.handleSubmit(submit)}>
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
                {isLoading || editTimetableIsPending || loading ? (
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
                      currentTimetable?.data?.days?.map((period, i) => (
                        <div className="" key={period.id}>
                          {period?.periods?.map((item, index) => (
                            <div className="py-3 bg-white px-4" key={index + 1}>
                              <TeacherSubjectSelector
                                valueIndex={currentClass?.classArms.findIndex((item) => item.id === selectedArm) || 0}
                                dayIndex={i}
                                periodIndex={index}
                                dayId={period.id}
                                {...item}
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
        </FormProvider>
      </div>
    </div>
  );
};

export default CreateTimetableForm;

interface SelectorProps extends Period {
  dayIndex: number;
  periodIndex: number;
  dayId: string;
  valueIndex: number;
}

function TeacherSubjectSelector({ subjectId, dayIndex, periodIndex, valueIndex }: SelectorProps) {
  const form = useFormContext<FormType>();

  // init state from subject prop or form values
  const [selectedSubject, setSelectedSubject] = useState(
    () => subjectId || form.getValues(`timetables.${valueIndex}.days.${dayIndex}.periods.${periodIndex}.subjectId`) || "",
  );

  const data = useSchoolSubjects();

  const { data: allTeachers } = useTeachers();

  const { data: teachers } = useTeachers({ subjectIds: selectedSubject ? [selectedSubject] : [] });

  const errors = form.formState.errors;

  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2">
      <FormField
        name={`timetables.${valueIndex}.days.${dayIndex}.periods.${periodIndex}.subjectId`}
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <Select
              key={Date.now() + dayIndex + periodIndex}
              {...field}
              onValueChange={(val) => {
                field.onChange(val);
              }}
            >
              <FormControl>
                <SelectTrigger className="font-bold text-sm text-black border-none">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {data?.data &&
                  data?.data?.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.subjectName}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        name={`timetables.${valueIndex}.days.${dayIndex}.periods.${periodIndex}.teacherId`}
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <Select
              key={Date.now() + dayIndex + periodIndex + 1}
              {...field}
              onValueChange={(val) => {
                field.onChange(val);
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
      />
    </div>
  );
}
