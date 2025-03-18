"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"; 
import { subjectsData } from "../classData"; 
import { Badge } from "@/components/ui/badge";
import Classes from "./Classes";

export function SubjectsAccordion() {
  return (
    <Accordion className="flex flex-col gap-4 bg-[#fbfcfe] rounded-[8px]" type="single" collapsible>
      {subjectsData.map((subject, i) => (
        <AccordionItem key={i} value={`teacher-${i}`}>
          <AccordionTrigger className="bg-[#FBFCFE] px-4 py-2 min-h-[98px] rounded-t-[8px] border-b-0">{subject.teacher}</AccordionTrigger>
          <AccordionContent className="bg-background border-x border-x-grey-300">
            {/* 
              Nested Accordion for the subject's weeks.
            */}
            <Accordion className="flex flex-col gap-1 px-4 pt-4" type="single" collapsible>
              {subject.weeks.map((week, j) => (
                <AccordionItem key={j} value={`week-${j}`}>
                  <AccordionTrigger className="max-w-[279px] px-4 border border-grey-300 rounded-[4px] text-sm font-medium text-em-black">{week.title}</AccordionTrigger>
                  <AccordionContent>
                   <header className="pt-2 flex flex-col gap-2">
                    <div className="flex gap-2">
                        <p className="text-sm font-medium text-em-black">Monday and Thursday</p>
                        <Badge className="hover:text-background rounded-sm px-2 text-xs font-medium text-[10px] py-[1px] text-primary-blue-300 bg-primary-blue-100">Live Class</Badge>
                    </div>
                    <p className="font-medium text-xs text-em-black"><span className="text-em-black font-normal text-xs">Aspect:</span>Rules of Concord</p>
                   </header>
                   <Classes />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
