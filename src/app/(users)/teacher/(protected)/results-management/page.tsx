import ResultsTabTable from "@/components/teacher/portal/result-management/ResultsTabTable";
import ResultsTabTop from "@/components/teacher/portal/result-management/ResultsTabTop";
import { Add } from "iconsax-react";
import React from "react";

const page = () => {
  return (
    <section className="flex flex-col gap-[45px]">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-em-black">Result Management - Grade 2B</h1>
      </header>

      <main className="pb-12 bg-background rounded-lg px-4">
        <div>
          <ResultsTabTop />
          <ResultsTabTable />
        </div>
      </main>
    </section>
  );
};

export default page;
