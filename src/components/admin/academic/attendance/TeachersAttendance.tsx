import React from 'react'
import CustomSelect from '@/components/select/CustomSelect'
import { logOptions,teachersDateOption} from './attendanceData'
import TeachersAttendanceTable from './TeachersAttendanceTable'
import AttendancePieGuage from "./AttendancePieGuage"

const TeachersAttendance = () => {
  return (
    <div className='flex flex-col'>
  <header className='flex items-center gap-3 px-3'>
     <CustomSelect options={teachersDateOption} label='Date:' />
     <CustomSelect options={logOptions} label='Log:' />
   </header>
   <main className='pl-3 flex gap-7'>
            <TeachersAttendanceTable />
            <AttendancePieGuage attendee='Teachers' />
   </main>
</div>
  )
}

export default TeachersAttendance