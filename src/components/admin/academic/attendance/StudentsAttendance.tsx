import React from 'react'
import CustomSelect from '@/components/select/CustomSelect'
import { logOptions,dateOptions,JssArm } from './attendanceData'
import StudentsAttendanceTable from './StudentsAttendanceTable'
import AttendancePieGauge from './AttendancePieGuage'

const StudentsAttendance = () => {
  return (
    <div className='flex flex-col'>
         <header className='flex items-center gap-3 px-3'>
            <CustomSelect options={JssArm} label='Class:' />
            <CustomSelect options={dateOptions} label='Arm:' />
            <CustomSelect options={logOptions} label='Log:' />
          </header>
          <main className='pl-3 flex gap-7'>
            <StudentsAttendanceTable />
            <AttendancePieGauge />
          </main>
    </div>
  )
}

export default StudentsAttendance