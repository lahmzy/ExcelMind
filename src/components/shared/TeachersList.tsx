import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Teacher, useSharedTeachers, useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { getInitials, getUsersInitials } from "@/lib/utils";
import { StaticImageData } from "next/image";
import React from "react";

interface ListProps {
  selected: { id: string; label: string; avatarUrl?: string | StaticImageData }[];
  setSelected: React.Dispatch<React.SetStateAction<{ id: string; label: string; avatarUrl?: string | StaticImageData }[]>>;
}

function TeachersList({ selected, setSelected, ...props }: ListProps) {
  const { data: teachers } = useSharedTeachers();
  
  const toggleSelection = (id: string, name: string, avatarUrl: string | StaticImageData) => {
    setSelected((prev) => {
      const exists = prev.some((item) => item.id === id);
      return exists ? prev.filter((item) => item.id !== id) : [...prev, { id, label: name, avatarUrl }];
    });
  };

  return (
    <div>
      {teachers.map(({ avatarUrl, fullName, id, firstName, lastName }: Teacher) => {
        const isSelected = selected.some((student) => student.id === id);
        return (
          <div
            key={id}
            className={`flex items-center border-b border-b-grey-200 gap-6 px-6 py-2 last:border-b-0 ${isSelected ? "bg-[#F1F0FA] rounded-sm" : ""}`}
          >
            <div className="flex gap-2 items-center">
              <Avatar>
                <AvatarImage src={avatarUrl} alt={fullName} />
                <AvatarFallback>{getUsersInitials(firstName, lastName)}</AvatarFallback>
              </Avatar>
              <label className="font-bold text-sm text-em-black">{fullName}</label>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TeachersList;
