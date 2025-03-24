import React from 'react'
import AttendanceTable from '@/components/teacher/portal/attendance/AttendanceTable'

const AttendancePage = () => {
  return (
    <section>
        <h1 className="text-2xl font-bold text-em-black">Attendance</h1>
        <AttendanceTable />
    </section>
  )
}

export default AttendancePage
