import { Switch } from "@/components/ui/switch";
import { CloseCircle } from "iconsax-react";
import React, { FC, useState } from "react";
import CheckboxCard from "./CheckboxCard";
import RecipientSelector from "./RecipientSelector";
import SendAs from "./SendAs";
import ComposeFooter from "./ComposeFooter";

const recipientGroups = [
  { id: "teachers", label: "All Teachers" },
  { id: "students", label: "All Students" },
  { id: "parents", label: "All Parents" },
];

interface ComposeProps {
  handleClose: (val: boolean) => void;
}

const Compose: FC<ComposeProps> = ({ handleClose }) => {
  const [selectedGroups, setSelectedGroups] = useState<{ id: string; label: string }[]>([]);

  const handleCheckboxChange = (group: { id: string; label: string }) => {
    setSelectedGroups((prev) =>
      prev.some((g) => g.id === group.id)
        ? prev.filter((g) => g.id !== group.id)
        : [...prev, group]
    );
  };

  return (
    <div className="px-8">
      <header className="flex justify-between items-center py-4 border-b border-b-grey-300">
        <h1 className="text-foreground text-2xl font-medium">Compose</h1>
        <CloseCircle size="26" color="#8999A9" onClick={() => handleClose(false)} />
      </header>
      <main>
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
            <div className="flex gap-2">
              <label className="text-xs text-grey-500" htmlFor="select-all">
                Select All
              </label>
              <Switch className="w-[30px] h-4" id="select-all" />
            </div>
          </div>

          {/* Display selected groups (Brownish Tags like 'All Teachers') */}
          {selectedGroups.length > 0 && (
            <div className="flex gap-2 flex-wrap mt-2">
              {selectedGroups.map((group) => (
                <p key={group.id} className=" border  border-[#f48c06] bg-[#F48C0633] p-4 rounded-full text-xs font-medium text-em-black">
                  {group.label}
                </p>
              ))}
            </div>
          )}
        </div>
        <RecipientSelector />
        <SendAs />
        <ComposeFooter />
      </main>
    </div>
  );
};

export default Compose;
