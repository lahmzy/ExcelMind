import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import useAdminGetStudentResult from '@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResult';
import { Student, useSharedStudents, useStudents } from '@/hooks/graphql/queries/admin/useStudents';
import { useSharedTeachers } from '@/hooks/graphql/queries/admin/useTeachers';
import { useTeacherStudents } from '@/hooks/graphql/queries/teacher/useTeacherStudents';
import { getInitials, getUsersInitials } from '@/lib/utils';
import Image, { StaticImageData } from 'next/image';
import React from 'react'

interface ListProps {
  selected: { id: string; label: string; avatarUrl?: string | StaticImageData }[];
  setSelected: React.Dispatch<React.SetStateAction<{ id: string; label: string; avatarUrl?: string | StaticImageData }[]>>;
  user?: string
}

function StudentList({ selected, setSelected, user }: ListProps) {
        const { data: students, loading, error } = useSharedStudents();

       const toggleSelection = (id: string, name: string, avatarUrl: string | StaticImageData) => {
            setSelected((prev) => {
              const exists = prev.some((item) => item.id === id);
              return exists ? prev.filter((item) => item.id !== id) : [...prev, { id, label: name, avatarUrl }];
            });
          };

   return (
    <>
  <div>
          {students.map(({ avatarUrl, fullName, id, firstName, lastName }: Student) => {
            const isSelected = selected.some((student) => student.id === id);
            return (
              <div
                key={id}
                className={`flex items-center border-b border-b-grey-200 gap-6 px-6 py-2 last:border-b-0 ${isSelected ? "bg-[#F1F0FA] rounded-sm" : ""}`}
              >
                <Checkbox
                  id={id}
                  className={`w-6 h-6 rounded-[5px] border   data-[state=checked]:bg-custom-blue/10 data-[state=checked]:border-custom-blue data-[state=checked]:text-custom-blue`}
                  checked={isSelected}
                  onCheckedChange={() => toggleSelection(id, fullName, avatarUrl)}
                />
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
    </>
  )
}

export default StudentList