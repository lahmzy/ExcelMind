import CustomSelect from "@/components/select/CustomSelect";
import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminTimetables } from "@/hooks/graphql/queries/admin/academics/timetable/useAdminTimetable";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableStructure";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { Calendar2, Edit2, ExportSquare } from "iconsax-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import ActiveClassTimetable from "./ActiveClassTimetable";
import CreateTimetable from "./CreateTimetable";

const ClassTimetable = () => {
  const { classLevels } = useClassLevels();
  const { classesWithArms, isLoading: classesLoading } = useClassWithArms();

  const [selectedClass, setSelectedClass] = useState("");
  const [classArmOptions, setClassArmOptions] = useState<{ label: string; value: string }[]>([]);
  const [selectedArm, setSelectedArm] = useState("");

  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();

  const currentClassTimetableStructure = timetableStructure?.find((item) => item.classLevelId === selectedClass);

  const { data, isLoading } = useAdminTimetables({ classLevelId: selectedArm });

  const classes = classLevels?.map((cls) => ({
    label: cls.className,
    value: cls.id,
  }));

  const classArms = classesWithArms?.map((cls) => ({
    label: cls.armTitle,
    value: cls.armId,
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
      setClassArmOptions(
        options.map((option) => ({
          label: option.armTitle,
          value: option.armId,
        })),
      );
      if (options.length > 0) {
        setSelectedArm(options[0].armId);
      }
    }
  }, [selectedClass]);

  if (isLoading || structureLoading) {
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
          <div className="w-fit">
            <CustomRadio data={classArmOptions} value={selectedArm} setValue={setSelectedArm} />
          </div>
        </div>
        {data && data?.length > 0 && (
          <div className="flex items-center gap-[6px]">
            <Button className="py-2.5 px-4 bg-white text-custom-blue border border-grey-200 text-sm font-medium">
              <ExportSquare size={16} color="#094989" /> Export Timetable
            </Button>
            <Link
              href={`/admin/academic/timetable/create-timetable?id=${currentClassTimetableStructure?.id}&class=${selectedClass}`}
            >
              <Button className="py-2.5 px-4 bg-white text-custom-blue border border-grey-200 text-sm font-medium">
                <Edit2 size={16} color="#094989" /> Edit Timetable
              </Button>
            </Link>
          </div>
        )}
      </div>
      {data && data?.length > 0 ? (
        <ActiveClassTimetable id={data?.[0].id} days={data?.[0].days} />
      ) : (
        <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
          <div className="grid place-items-center min-h-[70vh] ">
            <div className="flex flex-col justify-center items-center w-[304px] m-auto">
              <Calendar2 size={24} color="#8999A9" />
              <p className="mt-2 mb-6 text-grey-400">No timetable for created yet</p>
              <CreateTimetable selectedClassId={selectedClass}>
                <Button className="w-full bg-button text-white h-auto p-2.5 rounded-[5px]"> + Create new timetable</Button>
              </CreateTimetable>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};

export default ClassTimetable;
