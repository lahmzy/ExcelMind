import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { Calendar2 } from "iconsax-react";
import React from "react";
import ActiveClassTimetable from "./ActiveClassTimetable";
import CreateTimetable from "./CreateTimetable";

const ClassTimetable = () => {
  const { classLevels } = useClassLevels();

  const classes = classLevels?.map((cls) => ({
    label: cls.className,
    value: cls.id,
  }));

  const isEmpty = false;
  if (isEmpty) {
    return (
      <div>
        <div className="w-fit mb-4">
          <CustomSelect label="Class" options={classes} />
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
