import CustomSelect from "@/components/select/CustomSelect";
import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminTimetables } from "@/hooks/graphql/queries/admin/academics/timetable/useAdminTimetable";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableStructure";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { CLASS_MATCH, sortTableByDaysOfTheWeek } from "@/lib/utils";
import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { Calendar2, Edit2, ExportSquare } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import ActiveClassTimetable from "./ActiveClassTimetable";
import CreateTimetable from "./CreateTimetable";

const ClassTimetable = () => {
  const { classesWithArms, classLevels, isLoading: classesLoading } = useClassWithArms();

  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();

  const [selectedClass, setSelectedClass] = useState("");
  const [classArmOptions, setClassArmOptions] = useState<{ label: string; value: string }[]>([]);
  const [selectedArm, setSelectedArm] = useState("");

  const { data, isLoading, refetch } = useAdminTimetables({ classArmId: selectedArm });

  // TODO: use an endpoint to fetch this
  const currentClassTimetableStructure = timetableStructure?.find((item) => item.classLevelId === selectedClass);

  const classes = classLevels?.map((cls) => ({
    label: CLASS_MATCH[cls.className],
    value: cls.id,
  }));

  useEffect(() => {
    if (classes) {
      if (classes.length > 0) {
        setSelectedClass(classes[0].value);
      } else {
        setSelectedClass("");
      }
    }
  }, [classes?.length]);

  useEffect(() => {
    if (selectedClass) {
      const options = classesWithArms.filter((item) => item.classId === selectedClass) || [];
      console.log({ running: classesWithArms });
      setClassArmOptions(
        options.map((option) => ({
          label: option.formattedArmTitle,
          value: option.armId,
        })),
      );
      if (options.length > 0) {
        setSelectedArm(options[0].armId);
      }
    }
  }, [selectedClass]);

  const daysOnly = sortTableByDaysOfTheWeek(data?.[0].days || []).flatMap((item) => item.day);

  const timePeriods =
    data?.[0]?.days?.[0]?.periods.flatMap(
      (val) => `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
    ) || [];

  const days: ITimetableDay[] = data?.[0]?.days || [];

  function exportTimetable() {
    const workbook = XLSX.utils.book_new();

    // Add days as headers
    const headers = ["Time Periods", ...daysOnly];
    const data = [headers];

    // Add timetable data
    timePeriods.forEach((time, rowIndex) => {
      const row = [time];
      sortTableByDaysOfTheWeek(days).forEach((day) => {
        const period = day.periods?.[rowIndex];
        row.push(period?.subject?.subjectName || "FREE PERIOD");
      });
      data.push(row);
    });

    // Create worksheet and add to workbook
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Timetable");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileName = classArmOptions.find((item) => item.value === selectedArm)?.label || "Timetable";
    // Export workbook
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  }

  if (isLoading || structureLoading || classesLoading) {
    return (
      <div className="grid-cols-6 gap-4 grid pt-10">
        {[...Array(42)].fill("i").map((_, i) => (
          <Skeleton key={`skeleton-${i}`} className="h-28  w-full" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-6  w-fit">
          <div className="w-fit">
            <CustomSelect
              label="Class"
              options={classes}
              onChange={(e) => setSelectedClass(e.target.value)}
              value={selectedClass}
            />
          </div>
          {/* if class structure exists, at least one class arm has timetable created */}
          {currentClassTimetableStructure && (
            <div className="w-fit">
              <CustomRadio data={classArmOptions} value={selectedArm} setValue={setSelectedArm} />
            </div>
          )}
        </div>
        {data && data?.length > 0 && (
          <div className="flex items-center gap-[6px]">
            <Button
              className="py-2.5 px-4 bg-white text-custom-blue border border-grey-200 text-sm font-medium"
              onClick={exportTimetable}
            >
              <ExportSquare size={16} color="#094989" /> Export Timetable
            </Button>
            {currentClassTimetableStructure && (
              <Link
                href={`/admin/academic/timetable/create-timetable?id=${currentClassTimetableStructure?.id}&class=${selectedClass}`}
              >
                <Button className="py-2.5 px-4 bg-white text-custom-blue border border-grey-200 text-sm font-medium">
                  <Edit2 size={16} color="#094989" /> Edit Timetable
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>


      {data && data?.length > 0 ? (
        <ActiveClassTimetable refetchQuery={refetch} id={data?.[0]?.id} days={data?.[0]?.days} />
      ) : (
        <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
          <div className="grid place-items-center min-h-[70vh] ">
            <div className="flex flex-col justify-center items-center w-[304px] m-auto">
              <Calendar2 size={24} color="#8999A9" />
              <p className="mt-2 mb-6 text-grey-400">No timetable created yet</p>
              {currentClassTimetableStructure ? (
                <Link
                  href={`/admin/academic/timetable/create-timetable?id=${currentClassTimetableStructure?.id}&class=${selectedClass}`}
                >
                  <Button className="w-full bg-button text-white h-auto p-2.5 rounded-[5px]"> + Create timetable</Button>
                </Link>
              ) : (
                <CreateTimetable selectedClassId={selectedClass}>
                  <Button className="w-full bg-button text-white h-auto p-2.5 rounded-[5px]"> + Create new timetable</Button>
                </CreateTimetable>
              )}
            </div>
          </div>
        </main>
      )}
    </div>
  );
};

export default ClassTimetable;
