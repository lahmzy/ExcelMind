"use client"

import ResultsTabTable from "@/components/teacher/portal/result-management/ResultsTabTable";
import ResultsTabTop from "@/components/teacher/portal/result-management/ResultsTabTop";
import { Add } from "iconsax-react";
import React from "react";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
import { resultsData } from "@/components/teacher/portal/result-management/data";

const Page = () => {

  const {classesWithArms} = useTeacherClassWithArms()


  return (
    <section className="flex flex-col gap-[45px]">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-em-black">Result Management - {classesWithArms[0]?.armTitle || ""} </h1>
      </header>

      <main className="pb-12 bg-background rounded-lg px-4">
        <div>
          <ResultsTabTop data={resultsData} />
          <ResultsTabTable data={resultsData} />
        </div>
      </main>
    </section>
  );
};

export default Page;
