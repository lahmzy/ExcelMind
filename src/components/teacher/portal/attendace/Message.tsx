"use client"
import React,{useState} from 'react'
import CheckboxCard from '../messages/CheckboxCard';
import SendAs from '../messages/SendAs';
import ComposeFooter from '../messages/ComposeFooter';
const recipientGroups = [
    { id: "students", label: "Students" },
    { id: "parents", label: "Parents" },
    { id: "admin", label: "Admin" },
  ];

const Message = () => {

   const [selectedGroups, setSelectedGroups] = useState<{ id: string; label: string }[]>([]);
  
    const handleCheckboxChange = (group: { id: string; label: string }) => {
      setSelectedGroups((prev) =>
        prev.some((g) => g.id === group.id)
          ? prev.filter((g) => g.id !== group.id)
          : [...prev, group]
      );
    };
  return (
    <div className='p-4 rounded-lg'>
       <div className="flex flex-col gap-2 mt-2">
          <h2 className="font-medium text-lg text-grey-500">Send To</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              {recipientGroups.map((group) => (
                <CheckboxCard
                  key={group.id}
                  id={group.id}
                  label={group.label}
                  checked={selectedGroups.some((g) => g.id === group.id)}
                  onChange={() => handleCheckboxChange(group)}
                />
              ))}
            </div>
          </div>
        </div>
        <SendAs teacherAttendance />
        <ComposeFooter />
    </div>
  )
}

export default Message
