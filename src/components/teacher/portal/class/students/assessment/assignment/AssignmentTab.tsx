import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import React from "react";
import matrix from "../../../../../../../../public/images/matrix.png";
import { assignmentsList } from "../../../classData";

const AssignmentTab = () => {
  return (
    <Accordion type="single" collapsible>
      {assignmentsList.map((weekData, index) => (
        <AccordionItem key={index} value={`week-${index}`}>
          <AccordionTrigger>
            <div className="flex items-start flex-col gap-1 bg-red-200">
              <p className="">{weekData.week}</p>
              <span className="inline-block text-[8px] text-grey-200">{weekData.subject}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-2">
            {weekData.assignments.map((assignment, i) => (
              <div key={i} className="p-4 border-b flex justify-between items-center">
                <div className="flex gap-2">
                  <Image src={matrix} alt="matrix" className="w-8 h-8" />
                  <h3 className="font-medium text-em-black text-xs">{assignment.title}</h3>
                  <p className="text-xs text-em-black font-normal">Due: {assignment.dueDate}</p>
                </div>

                <p
                  className={`${assignment.status === "SUBMITTED" ? "text-success-green " : "text-error-red"} text-xs font-medium border-r-[0.5px] border-r-grey-300 pr-4 min-w-[126px]`}
                >
                  {assignment.status}
                </p>
                <p
                  className={`${assignment.graded === "graded" ? "text-primary-blue-300" : "text-warning-yellow"} text-xs font-medium border-r-[0.5px] border-r-grey-300 pr-4 min-w-[110px]`}
                >
                  {assignment.graded}
                </p>
                <p className="font-semibold">Score: {assignment.score}</p>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default AssignmentTab;
