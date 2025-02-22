import { Switch } from "@/components/ui/switch";
import { CloseCircle } from "iconsax-react";
import React, { useState } from "react";
import CheckboxCard from "./CheckboxCard";
import RecipientSelector from "./RecipientSelector";

const recipientGroups = [
  { id: "teachers", label: "Teachers" },
  { id: "students", label: "Students" },
  { id: "parents", label: "Parents" },
];

const Compose = () => {
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);

  const handleCheckboxChange = (id: string) => {
    setSelectedGroups((prev) => (prev.includes(id) ? prev.filter((group) => group !== id) : [...prev, id]));
  };
  return (
    <div className="px-8">
      <header className=" flex justify-between items-center py-2 border-b border-b-grey-300">
        <h1 className="text-foreground text-2xl font-medium">Compose</h1>
        <CloseCircle size="26" color="#8999A9" />
      </header>
      <main>
        <div className="flex flex-col gap-2">
          <h2 className="font-medium text-lg text-grey-500">Send To</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              {recipientGroups.map((group) => (
                <CheckboxCard
                  key={group.id}
                  id={group.id}
                  label={group.label}
                  checked={selectedGroups.includes(group.id)}
                  onChange={handleCheckboxChange}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <label htmlFor="select-all">Airplane Mode</label>
              <Switch id="select-all" />
            </div>
          </div>
        </div>

        <RecipientSelector />
      </main>
    </div>
  );
};

export default Compose;
