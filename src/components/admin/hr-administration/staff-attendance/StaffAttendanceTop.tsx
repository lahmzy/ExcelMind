import React from 'react'
import TotalStaffAttendance from './TotalStaffAttendance'
import DepartmentAttendance from './DepartmentAttendance'

const StaffAttendanceTop = () => {
  return (
    <div className='grid grid-cols-2 gap-6 min-h-[300px]'>
      <TotalStaffAttendance />
      <DepartmentAttendance />
    </div>
  )
}

export default StaffAttendanceTop
