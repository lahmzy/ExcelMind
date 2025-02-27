import React,{useState} from 'react'
import GuageCard from '@/components/admin/academic/attendance/GuageCard'
import { gaugeData } from '@/components/admin/academic/attendance/attendanceData'
import AttendancePie from './AttendancePie'
import { sujects } from '../../classData'
import SubjectCard from '../SubjectCard'
import { attendanceData } from '../../classData'
import AttendanceCard from './AttendanceCard'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const AttendanceTab = () => {

    const [currentSubject, setCurrentSubject] = useState("F/Mathematics")
    
      const handleSubjectChange = (item:string) => {
        setCurrentSubject(item)
      }
  return (
    <div>
      <header className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <AttendancePie />
          <div className="overview-shadow grow background-white border w-full rounded-[10px] flex items-center justify-between px-4 py-3">
            {gaugeData.map((item, index) => (
              <GuageCard key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {sujects.map((item, index) => (
            <SubjectCard subjectName={item} key={index} currentSubject={currentSubject} handleSubjectChange={handleSubjectChange} />
          ))}
        </div>
      </header>
      <main className='mt-4'>
      <Accordion type="single" collapsible className="w-full border border-grey-300 rounded-lg">
      {attendanceData.map((weekData, index) => (
        <AccordionItem className='first:rounded-t-lg' key={index} value={`week-${index}`}>
          <AccordionTrigger className={`bg-grey-300 px-4 ${index===0 ? "rounded-t-lg" : ""}`}>{weekData.week}</AccordionTrigger>
          <AccordionContent className='bg-background'>
            <div className="flex flex-col gap-4">
              {weekData.classes.map((classData, i) => (
                <AttendanceCard key={i} {...classData} />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
      </main>
    </div>
  )
}

export default AttendanceTab
