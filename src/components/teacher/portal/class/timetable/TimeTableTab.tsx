import React from 'react'
import { ArrowLeft2 } from 'iconsax-react'
import { ArrowRight2 } from 'iconsax-react'
import { Calendar } from 'iconsax-react'
import {schedule} from "../classData"
import TimeTableCard from './TimeTableCard'

const TimeTableTab = () => {
  return (
    <div>
      <header className='flex justify-between items-center pt-2'>
        <h2 className='text-base font-bold text-em-black'>Week 1 (7 Jan 2025 - 14 Jan 2025)</h2>
        <div className='flex items-center gap-2'>
         <ArrowLeft2 size={16} color="#8999A9" />
         <div className='flex items-center gap-1'>
            <Calendar size={16} color="#8999A9" />
            <span>Week 1</span>
         </div>
         <ArrowRight2 size={16} color="#8999A9" />
        </div>
      </header>
      <main className='bg-[#F8F8FB] mt-4 rounded-[8px] p-4'>
        {schedule.map((day) => (
                <div key={day.weekday} className="mb-4 flex gap-4 items-center">
                  <h3 className="font-bold text-sm text-em-black leading-[18.9px] uppercase min-w-[50px]">{day.weekday}</h3>
                  <div className="grid lg:grid-cols-5 grow gap-4">
                    {day.subjects.map((subject, index) => (
                      <TimeTableCard key={index} subjectTitle={subject.subjectTitle} startTime={subject.startTime} endTime={subject.endTime} classType={subject.classType} teacher={subject.teacher} />
                    ))}
                  </div>
                </div>
              ))}
      </main>
    </div>
  )
}

export default TimeTableTab
