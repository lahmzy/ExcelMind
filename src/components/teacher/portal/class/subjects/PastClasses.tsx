import React from 'react'
import { pastClasses } from '../classData'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"; 
import PastClassesSubject from './PastClassesSubject';

const PastClasses = () => {
  return (
    <Accordion type="single" collapsible>
    {pastClasses.map((classItem, index) => (
      <AccordionItem key={index} value={`item-${index}`}>
        <AccordionTrigger className="flex justify-between first:rounded-t-[8px] last:rounded-b-[8px] items-center px-2 py-4 bg-primary-teal-300 text-white rounded-lg">
            <h3 className=" font-medium text-sm">{classItem.title}</h3>
            <p className="font-meidum text-xs">{classItem.date}</p>
        </AccordionTrigger>
        <AccordionContent className="p-4 px-2 bg-[#F4FCFD] py-4  border border-primary-teal-300">
          <PastClassesSubject/>
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
  )
}

export default PastClasses
