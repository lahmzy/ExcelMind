import { useState } from "react";
import annet from "../../../../../public/images/annetBlack.png"
import UserList from "./UserList";

const checkboxOptions = [
    { id: "teachers", label: "All Teachers" },
    { id: "students", label: "All Students" },
    { id: "parents", label: "All Parents" },
  ];

const Checkbox = ({ id, label }: { id: string; label: string }) => (
    <label htmlFor={id} className="flex h-10 items-center justify-between w-[205px] gap-2 cursor-pointer px-2 border border-grey-300 rounded-lg">
       <span className="font-medium text-xs text-em-black">{label}</span>
      <input type="checkbox" id={id} className="w-4 h-4 rounded-sm border border-grey-300" />
    </label>
  );

const RecipientSelector = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const users = [
    { id: "1", name: "Hammed Lyka", role: "Grade 4B", imageUrl:annet },
    { id: "2", name: "Hammed Zee", role: "Class teacher",imageUrl:annet },
    { id: "3", name: "Hammed Zee", role: "Class teacher",imageUrl:annet },
    { id: "4", name: "Hammed Zee", role: "Class teacher",imageUrl:annet },
  ];

  

  return (
    <div className="relative w-full mt-2">
      {/* Input field */}
      <input
        type="text"
        className="w-full border-b border-gray-300 placeholder:italic focus:outline-none focus:border-blue-500 p-2"
        placeholder="To all Parents"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(e.target.value.length > 0);
        }}
      />

      {/* Overlay Dropdown */}
      {open && (
        <div className="absolute left-0 mt-2 w-full bg-white z-10 border border-gray-200 shadow-md rounded-md p-4">
          <div className="flex justify-between gap-3 mb-3">
            {checkboxOptions.map((option) => (
              <Checkbox key={option.id} id={option.id} label={option.label} />
            ))}
          </div>

          {/* Users List */}
          <ul>
            {users.map((user,index) => (
              <UserList key={index} imageUrl={user.imageUrl} name={user.name} role={user.role} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RecipientSelector;
