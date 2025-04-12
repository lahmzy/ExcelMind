import { Button } from '@/components/ui/button'
import React from 'react'
import { ExportSquare } from 'iconsax-react'
import StatusInfo from './StatusInfo'
import TotalStaffAttendancePieGuage from './TotalStaffAttendancePieGuage'

const TotalStaffAttendance = () => {
  return (
    <div className='p-6 rounded-[10px] staff-shadow'>
      <header className='border-b border-b-grey-200 pb-4 flex gap-12 items-center p-6 rounded-t-[10px] justify-between'>
        <h2 className='text-em-black text-base font-bold'>Total Staff Attendance</h2>
        <Button className='flex items-center gap-2 border border-grey-200 rounded-[5px] bg-background'>
          <ExportSquare size={14} color='#094989' />
          <span className='inline-block text-primary-blue-300'>Export Report</span>
        </Button>
      </header>
      <main className='flex items-center gap-36'>
        <TotalStaffAttendancePieGuage />
        <div className='flex flex-col gap-6'>
            <StatusInfo status="Present" amount={200} />
            <StatusInfo status="Late"  amount={15} />
            <StatusInfo status="Absent"  amount={15} />
        </div>
      </main>
    </div>
  )
}

export default TotalStaffAttendance
