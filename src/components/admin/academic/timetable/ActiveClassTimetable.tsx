import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { Edit2, Export, ExportSquare, Information } from "iconsax-react";
import Image from "next/image";
import React, { useState } from "react";

const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const periods = [
  { period: "8:00 AM - 8:40 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "8:40 AM - 9:20 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "9:20 AM - 10:00 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "10:00 AM - 10:40 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "10:40 AM - 11:20 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "11:20 AM - 12:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "12:00 PM - 12:40 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "12:40 PM - 1:20 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "1:20 PM - 2:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "2:00 PM - 2:40 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "2:40 PM - 3:20 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "3:20 PM - 4:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
];
const ActiveClassTimetable = () => {
  const { classLevels } = useClassLevels();

  const classes = classLevels?.map((cls) => ({
    label: cls.className,
    value: cls.id,
  }));
  return (
    <div>
      <div className="w-full flex justify-between mb-4 items-center">
        <CustomSelect label="Class" options={classes} />
        <div className="flex items-center gap-[6px]">
          <Button className="py-2.5 px-4 bg-white text-custom-blue border border-grey-200 text-sm font-medium">
            <ExportSquare size={16} color="#094989" /> Export Timetable
          </Button>
          <Button className="py-2.5 px-4 bg-white text-custom-blue border border-grey-200 text-sm font-medium">
            <Edit2 size={16} color="#094989" /> Edit Timetable
          </Button>
        </div>
      </div>
      <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
        <div className="py-7 rounded-[20px]">
          <div className="rounded-[10px] ">
            <div className="grid grid-cols-6 bg-grey-100 rounded-[10px]">
              {days.map((day, i) => (
                <div className="py-3" key={i}>
                  <p className="text-center  font-bold text-sm uppercase text-black">{day}</p>
                </div>
              ))}
            </div>
            {periods.map((period) => (
              <div className="bg-grey-100 grid grid-cols-6" key={period.period}>
                <div className="py-3 flex items-center justify-center">
                  <p className="text-center font-bold text-sm text-black">{period.period}</p>
                </div>
                <div className="py-3  px-4">
                  <SubjectTeacherInfo />
                </div>
                <div className="py-3  px-4">
                  <SubjectTeacherInfo />
                </div>
                <div className="py-3  px-4">
                  <SubjectTeacherInfo />
                </div>
                <div className="py-3  px-4">
                  <SubjectTeacherInfo />
                </div>
                <div className="py-3  px-4">
                  <SubjectTeacherInfo />
                </div>
              </div>
            ))}
            <div className=""></div>
          </div>
        </div>
      </main>
    </div>
  );
};

function SubjectTeacherInfo() {
  const isApproved = false;
  return (
    <div className="border-[0.5px] border-grey-200 rounded-[8px] bg-white p-3 space-y-2">
      <p className="font-bold text-sm text-black border-none">Mathematics</p>
      <div className="flex gap-[14px] justify-between">
        <p className="text-xs text-grey-500 border-[#F2F5F899]">Ayra Star</p>
        {isApproved ? <Approved /> : <Conflict />}
      </div>
    </div>
  );
}

function Approved() {
  return (
    <Dialog>
      <DialogTrigger>
        <Image alt="checked" src="/icons/checkbox.svg" width={16} height={16} />
      </DialogTrigger>
      <DialogContent className="py-[42px] px-[62px]">
        <div className="p-4 bg-[#4BB54333] border border-success-green text-success-green flex gap-2">
          <Image alt="checked" src="/icons/checkbox.svg" width={16} height={16} />
          <p className="font-medium text-base">Time slot approved</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
function Conflict() {
  return (
    <Dialog>
      <DialogTrigger>
        <Information size={16} color="#DB4A35" />
      </DialogTrigger>
      <DialogContent className="py-[42px] px-[62px]">
        <div className="p-4 bg-[#DB4A3533] justify-between items-center border border-error-red text-error-red flex gap-2">
          <div className="flex gap-2 items-center">
            <Information size={16} color="#DB4A35" />
            <p className="font-medium text-base">Conflict raised</p>
          </div>
          <ViewConflict />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ViewConflict() {
  const [form, setForm] = useState({
    reason: "",
    availablePeriod: "",
    timeFrom: "",
    timeTo: "",
  });

  return (
    <Dialog>
      <DialogTrigger className="underline">View</DialogTrigger>
      <DialogContent className="p-12 max-w-[635px] lg:w-full">
        <div className=" space-y-8">
          <div className="p-4 bg-[#DB4A3533] border border-error-red text-error-red flex gap-2">
            <div className="flex gap-2 items-center">
              <Information size={16} color="#DB4A35" />
              <p className="font-medium text-base">Conflict Raised</p>
            </div>
          </div>
          <form className="space-y-8">
            <div className="space-y-2">
              <label htmlFor="reason" className="font-medium text-base text-grey-500">
                Reason for unavailability
              </label>
              <Input id="reason" className="p-3 lg:p-4 text-black font-medium h-auto" />
            </div>
            <div className="space-y-2">
              <label htmlFor="reason" className="font-medium text-base text-grey-500">
                Available Period
              </label>
              <div className="grid grid-cols-2 gap-8">
                <Select>
                  <SelectTrigger className="p-3 lg:p-4 text-black font-medium h-auto">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monday">Monday</SelectItem>
                  </SelectContent>
                </Select>

                <Input id="reason" className="p-3 lg:p-4 text-black font-medium h-auto" />
              </div>
            </div>
            <div className="flex justify-end items-center gap-2.5">
              <Button className="h-auto p-4 text-custom-blue text-sm font-medium bg-white border border-grey-200 rounded-[5px]">
                Reject conflict
              </Button>
              <Button className="h-auto p-4 text-white border border-custom-blue text-sm font-medium bg-custom-blue rounded-[5px]">
                Change schedule
              </Button>
            </div>
          </form>
          {/* Conflict details */}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ActiveClassTimetable;
