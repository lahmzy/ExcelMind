import React from 'react'
import schedule from './attendanceData'
import TimeTableCard from './TimeTableCard'

const TimeTableDisplay = () => {
  return (
    <div className='bg-grey-100 p-6 rounded-[20px] max-w-[1100px] mt-5'>
      {schedule.map((day) => (
        <div key={day.weekday} className="mb-4 flex gap-4 items-center">
          <h3 className="font-bold text-sm text-em-black leading-[18.9px] uppercase min-w-[100px]">{day.weekday}</h3>
          <div className="grid grid-cols-4 gap-4">
            {day.subjects.map((subject, index) => (
              <TimeTableCard key={index} subjectTitle={subject.subjectTitle} startTime={subject.startTime} endTime={subject.endTime} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TimeTableDisplay