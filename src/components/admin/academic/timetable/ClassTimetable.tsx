import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useTimetables } from "@/hooks/graphql/queries/admin/useTimetable";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/useTimetableStructure";
import { Calendar2 } from "iconsax-react";
import React, { useEffect, useState } from "react";
import ActiveClassTimetable from "./ActiveClassTimetable";
import CreateTimetable from "./CreateTimetable";

const ClassTimetable = () => {
  const { classLevels } = useClassLevels();

  const [selectedClass, setSelectedClass] = useState("");
  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();
  const { data, isLoading } = useTimetables({ timetableStructureId: timetableStructure?.[0].id, classLevelId: selectedClass });

  console.log({ timetableStructure });

  const classes = classLevels?.map((cls) => ({
    label: cls.className,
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
  const isEmpty = true;
  if (isEmpty) {
    return (
      <div>
        <div className="w-fit mb-4">
          <CustomSelect
            label="Class"
            options={classes}
            onChange={(e) => setSelectedClass(e.target.value)}
            value={selectedClass}
          />
        </div>
        <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
          <div className="grid place-items-center min-h-[70vh] ">
            <div className="flex flex-col justify-center items-center w-[304px] m-auto">
              <Calendar2 size={24} color="#8999A9" />
              <p className="mt-2 mb-6 text-grey-400">No timetable for assessment yet</p>
              <CreateTimetable>
                <Button className="w-full bg-button text-white h-auto p-2.5 rounded-[5px]"> + Create new timetable</Button>
              </CreateTimetable>
            </div>
          </div>
        </main>
      </div>
    );
  }
  return <ActiveClassTimetable />;
};

export default ClassTimetable;
