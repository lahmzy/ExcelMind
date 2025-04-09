"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { ClassLevel, useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useTempTimetableStore } from "@/store/admin-tempTimetable-store";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const PreviewCreatedTimetable = () => {
  const [selectedArm, setSelectedArm] = useState("");
  const { data: tempData, schoolDays } = useTempTimetableStore();
  const [currentClass, setCurrentClass] = useState<ClassLevel | null>(null);
  const { classLevels, isLoading: classesLoading } = useClassLevels();

  const searchParams = useSearchParams();

  const classId = searchParams.get("class");

  const timePeriods =
    (tempData &&
      tempData
        ?.find((item) => item.armId === selectedArm)
        ?.data?.days?.[0]?.periods.flatMap(
          (val) => `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
        )) ||
    [];

  useEffect(() => {
    if (currentClass) {
      setSelectedArm(currentClass.classArms?.[0].id || "");
    }
  }, [currentClass?.id]);

  useEffect(() => {
    if (classLevels) {
      setCurrentClass(classLevels.find((item) => item.id === classId) || null);
    }
  }, [classLevels?.length]);

  const currentTimetable = tempData && tempData?.find((item) => item.armId === selectedArm);

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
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
      <div className="rounded-[10px] bg-[#FBFDFE] p-6">
        <div className="grid grid-cols-6 bg-[#FBFDFE] rounded-[10px]">
          <div className="py-3" role="time column">
            <p className="text-center font-bold text-sm uppercase text-black"></p>
          </div>
          {schoolDays?.map((day, i) => (
            <div className="py-3 " key={i}>
              <p className="text-center font-bold text-sm uppercase text-grey-500">{day}</p>
            </div>
          ))}
        </div>
        <div className="bg-[#FBFDFE] grid grid-cols-6">
          <div
            className="grid"
            style={{
              gridTemplateRows: `repeat(${timePeriods?.length}, 1fr}`,
            }}
          >
            {timePeriods.map((item) => (
              <div className="py-3 flex items-center justify-center" key={item}>
                <p className="text-center font-bold text-sm text-grey-500">{item}</p>
              </div>
            ))}
          </div>

          {currentTimetable?.data?.days?.map((period, i) => (
            <div className="" key={period.id}>
              {period?.periods?.map((item, index) => (
                <div className="py-3  px-4" key={index + 1}>
                  <TeacherSubjectSelector teacher={item?.teacher?.fullName || ""} subject={item?.subject?.subjectName || ""} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PreviewCreatedTimetable;

function TeacherSubjectSelector({ teacher, subject }: { teacher: string; subject: string }) {
  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2 min-h-[72px]">
      <p className="font-bold text-sm text-black border-none">{subject}</p>
      <p className="text-xs text-grey-500 w-fit border-[#F2F5F899]">{teacher}</p>
    </div>
  );
}
