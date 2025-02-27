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
            <div className="flex items-start flex-col gap-1">
              <p className="">{weekData.week}</p>
              <span className="inline-block text-xs text-em-blackb font-normal">{weekData.subject}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-2">
            {weekData.assignments.map((assignment, i) => (
              <div key={i} className="p-4 border-b flex justify-between items-center">
                <div className="flex gap-2">
                  <Image src={matrix} alt="matrix" className="w-8 h-8" />
                  <div className="flex flex-col gap-1 whitespace-nowrap">
                  <h3 className="font-medium text-em-black text-xs">{assignment.title}</h3>
                  <p className="text-xs text-em-black font-normal">Due: {assignment.dueDate}</p>
                  </div>
                </div>

                <p
                  className={`${assignment.status === "SUBMITTED" ? "text-success-green " : "text-error-red"} text-xs font-medium border-r pr-4 border-r-grey-300 `}
                >
                  {assignment.status}
                </p>
                <p
                  className={`${assignment.graded === "Graded" ? "text-primary-blue-300" : "text-warning-yellow"} text-xs font-medium border-r border-r-grey-300 pr-4 `}
                >
                  {assignment.graded}
                </p>
                <p className="font-semibold">{assignment.score}</p>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default AssignmentTab;
