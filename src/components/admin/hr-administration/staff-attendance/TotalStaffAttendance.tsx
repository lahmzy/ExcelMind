import { Button } from '@/components/ui/button'
import React from 'react'
import { Export } from 'iconsax-react'

const TotalStaffAttendance = () => {
  return (
    <div>
      <header className='border-b border-b-grey-200 pb-4 flex justify-between items-center p-6 rounded-[10px] staff-shadow'>
        <h2 className='text-em-black text-base font-bold'>Total Staff Attendance</h2>
        <Button className='flex items-center gap-2 border border-grey-200 rounded-[5px]'>
          <Export size={14} color='#094989' />
          <span className='inline-block text-primary-blue-300'>Export Report</span>
        </Button>
      </header>
    </div>
  )
}

export default TotalStaffAttendance
