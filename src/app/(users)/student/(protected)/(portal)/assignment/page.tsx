"use client";

import { subjects } from "@/components/student/portal/assignment/assignmentData";
import { RecordCircle } from "iconsax-react";
import Image from "next/image";
import { useState } from "react";
import pencil from "../../../../../../../public/images/pencil.png";
import { assignmentTabsLabel } from "@/components/student/portal/assignment/assignmentData";
import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";

const Page = () => {
  const [currentSubject, setCurrentSubject] = useState("");
  const [value, setValue] = useState("all");

  return (
    <section>
      <header className="flex justify-between items-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold leading-8 text-em-black">Assignment</h1>
          <p className="text-[#566676] text-base font-normal leading-5">
            Attend to your individual assignments as allocated to you
          </p>
        </div>
        <Image src={pencil} className="hidden sm:inline-block" alt="pencil" width={92} height={94} />
      </header>
      <main className="flex gap-12">
        <aside className="flex-col gap-2 hidden sm:flex min-w-[362px]">
          <h2 className="text-em-black font-bold text-base">Subjects</h2>
          <div className="flex flex-col gap-[15px]">
            {subjects.map((item, index) => (
              <div
                key={index}
                className={`bg-background border ${currentSubject === item.value ? "border-[#094989]" : "border-[#E1E9F1]"}  rounded-[12px] p-[22px]`}
              >
                <div className="flex justify-between">
                  <span className="inline-block text-[#506375] text-xs font-normal">{item.label}</span>
                  {currentSubject === item.value ? (
                    <RecordCircle onClick={() => setCurrentSubject(item.value)} size={18} color="#094989" />
                  ) : (
                    <RecordCircle onClick={() => setCurrentSubject(item.value)} size={18} color="#AFBDCA" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </aside>
        <section className=" grow">
            <header className="flex items-center justify-between">
             <CustomRadio assignmentRadio data={assignmentTabsLabel} setValue={setValue} value={value} />
             <h2 className="text-black font-medium text-base">3 new assignments</h2>
            </header>
        </section>
      </main>
    </section>
  );
};

export default Page;
