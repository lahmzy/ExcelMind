import { Button } from '@/components/ui/button'
import React from 'react'
import { ExportSquare } from 'iconsax-react'
import StatusInfo from './StatusInfo'
import TotalStaffAttendancePieGuage from './TotalStaffAttendancePieGuage'
import { useTotalStaffSummary } from '@/store/total-staff-summary-store'
import NoAttendanceTaken from '../../academic/attendance/NoAttendanceTaken'

const TotalStaffAttendance = () => {

  const {summary:staffSummary} = useTotalStaffSummary()
  return (
    <div className='px-4 rounded-[10px] staff-shadow'>
      <header className='border-b border-b-grey-200 pb-4 flex gap-12 items-center p-6 rounded-t-[10px] justify-between'>
        <h2 className='text-em-black text-base font-bold'>Total Staff Attendance</h2>
        <Button className='flex items-center gap-2 border border-grey-200 rounded-[5px] bg-background'>
          <ExportSquare size={14} color='#094989' />
          <span className='inline-block text-primary-blue-300'>Export Report</span>
        </Button>
      </header>
     {staffSummary?.attendanceRate === 0 ? <NoAttendanceTaken /> :  <main className='flex items-center gap-36'>
        <TotalStaffAttendancePieGuage summary={staffSummary} />
        <div className='flex flex-col gap-6'>
            <StatusInfo status="Present" amount={staffSummary?.totalPresent || 0} />
            <StatusInfo status="Late"  amount={staffSummary?.totalLate || 0} />
            <StatusInfo status="Absent"  amount={staffSummary?.totalAbsent || 0} />
        </div>
      </main>} 
    </div>
  )
}

export default TotalStaffAttendance
