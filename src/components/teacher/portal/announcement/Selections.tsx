"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import React, { useState } from "react";

function SelectItem({
  index,
  students,
  setStudents,
}: {
  index: string;
  students: Set<string>;
  setStudents: React.Dispatch<React.SetStateAction<Set<string>>>;
}) {
  const [isSelected, setIsSelected] = useState(students.has(index));

  function toggleSelection() {
    setIsSelected(!isSelected);
    if (isSelected) {
      students.delete(index);
      const result = new Set(students);
      setStudents(result);
    } else {
      setStudents(new Set(students).add(index));
    }
  }
  return (
    <div
      onClick={toggleSelection}
      className={cn("flex items-center gap-4 py-[7.5px] px-2", isSelected && "bg-primary-blue-100 rounded")}
    >
      <Image src="/images/user.png" alt="user profile" width={40} height={40} className="size-10 rounded-full" />
      <div className="">
        <p className="font-medium text-black text-sm tracking-[0%] mb-1">Hammad Lyka</p>
        <p className="font-medium text-xs tracking-[0%] text-grey-500">Grade B</p>
      </div>
      {isSelected && (
        <div className="ml-auto">
          <Image src="/icons/checkbox.svg" alt="check" width={20} height={20} />
        </div>
      )}
    </div>
  );
}

const Selections = ({ setTitle }: { setTitle: React.Dispatch<React.SetStateAction<string>> }) => {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("all");
  const [students, setStudents] = useState(new Set<string>());

  const options = [
    {
      label: "All",
      value: "all",
    },
    {
      label: "Grade 2B",
      value: "grade2b",
    },
    {
      label: "Grade 3B",
      value: "grade3b",
    },
    {
      label: "Grade 1A",
      value: "grade1a",
    },
    {
      label: "Grade 1B",
      value: "grade1b",
    },
  ];

  return (
    <div className="relative">
      <Button
        className="flex justify-between w-full bg-white hover:bg-white px-4 py-3 h-auto"
        type="button"
        onClick={() => {
          setTitle("Students");
          setOpen(!open);
        }}
      >
        <span className="font-medium text-sm tracking-[0%] text-grey-500">Student</span>
        <ArrowRight2 size={24} color="#566676" className={cn(open && "rotate-90 transition-all duration-200")} />
      </Button>
      {open && (
        <div className=" bg-white z-30 px-2 pb-4">
          <div className="flex justify-between gap-6 mb-4">
            <RadioGroup
              onValueChange={(val) => {
                console.log({ val });
                setChoice(val);
              }}
              // defaultValue={choice}
              className="flex h-full gap-4 justify-start"
            >
              {options.map((item, i) => (
                <div className="flex items-center space-y-0 relative w-fit h-full" key={i}>
                  <div className="absolute opacity-0 left-0 right-0  cursor-pointer">
                    <RadioGroupItem value={item.value} id={item.value} />
                  </div>
                  <label
                    className="font-normal z-20 cursor-pointer gap-4 flex items-center p-[10px] text-sm border border-grey-200 rounded-[8px]"
                    htmlFor={item.value}
                  >
                    <span className="flex flex-1 items-center gap-3 ">
                      <span className="text-black font-medium">{item.label}</span>
                    </span>
                    <Checkbox
                      checked={choice === item.value}
                      className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400 checked:bg-primary-300"
                    />
                  </label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div className="space-y-4  overflow-y-scroll">
            {[...Array(16)].map((_, i) => (
              <SelectItem index={String(i)} setStudents={setStudents} students={students} key={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Selections;
