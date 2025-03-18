import React from "react";
import { subjectLists } from "../classData";
import SubjectCard from "./SubjectCard";
const headerContent = [
  {
    amount: 12,
    role: "Subjects",
  },
  {
    amount: 15,
    role: "Teachers",
  },
  {
    amount: 30,
    role: "Students",
  },
];

const SubjectTab = () => {
  return (
    <div className="mt-6">
      <header className="flex items-center gap-4 border-b border-b-grey-300 pb-2">
        {headerContent.map((item,index) => (
            <div key={index} className="flex gap-2 items-center">
                <h1 className="text-em-black font-bold text-2xl">{item.amount}</h1>
                <span className="text-grey-500 text-sm font-medium">{item.role}</span>
            </div>
        ))}
      </header>
      <main className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 pt-4">
        {subjectLists.map((item,index) => (
            <SubjectCard key={index} {...item} />
        ))}
      </main>
    </div>
  );
};

export default SubjectTab;
