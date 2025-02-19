import SelectField from "@/components/form/SelectField";
import { Checkbox } from "@radix-ui/react-checkbox";
import { Search } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import React, { useState } from "react";
import ForwardToCard, { ForwardToProps } from "./ForwardToCard";
import { studentsList } from "./messagesData";

const ForwardTo = () => {
  const [selectedStudents, setSelectedStudents] = useState<ForwardToProps[]>([]);

  const toggleSelection = (id: string, label: string, avatar: string | StaticImageData) => {
    setSelectedStudents((prev) => {
      const exists = prev.some((item) => item.id === id);
      return exists ? prev.filter((item) => item.id !== id) : [...prev, { id, label, avatar }];
    });
  };

  const handleRemove = (id: string) => {
    const editedStudents = selectedStudents.filter((item) => item.id !== id)
    setSelectedStudents(editedStudents)
  }

  return (
    <div className="bg-background px-8 py-12 flex flex-col gap-4 max-h-[80vh] overflow-y-scroll default-scroll">
      <header>
        <h2 className="border-b border-b-grey-200 font-bold text-lg pb-4">Forward to</h2>
      </header>
      <div className="flex items-center w-full max-w-[400px] border border-gray-200 rounded-[3.79px] px-3 py-2">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search"
          className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-foreground font-bold text-sm">{selectedStudents.length} selected</p>
        <div className="flex flex-wrap gap-2">
          {selectedStudents.map((student) => (
            <ForwardToCard handleRemove={handleRemove} key={student.id} id={student.id} label={student.label} />
          ))}
        </div>
      </div>
      <main className="flex flex-col gap-3">
        {studentsList.map(({ avatar, label, id }) => {
          const isSelected = selectedStudents.some((student) => student.id === id);
          return (
            <div key={id} className={`flex items-center border-b border-b-grey-200 gap-6 px-6 py-2 last:border-b-0 ${isSelected ? "bg-grey-200 rounded-sm" : ""}`}>
              <Checkbox
                id={id}
                className="w-6 h-6 rounded-[5px] border border-accent-orange-200 checked:text-green-400"
                checked={isSelected}
                onCheckedChange={() => toggleSelection(id, label, avatar)}
              />
              <div className="flex gap-2 items-center">
                <Image alt="avatar image" src={avatar} width={44} height={44} className="w-11 h-11" />
                <label className="font-bold text-sm text-em-black">{label}</label>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};

export default ForwardTo;