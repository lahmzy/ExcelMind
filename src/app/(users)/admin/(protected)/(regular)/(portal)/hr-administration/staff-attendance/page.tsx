import React from 'react'
import SetupAttendance from "@/components/admin/hr-administration/staff-attendance/SetupAttendance";

const HrAdministrationStaffAttendance = () => {

  return (
    <section>
      <header className="flex justify-between items-center px-12 pt-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold leading-8 text-em-black">Attendance</h1>
          <p className="text-[#566676] text-base font-normal leading-5">View and manage staff attendance</p>
        </div>
      </header>
      <main className='px-12'>
        <SetupAttendance />
      </main>
    </section>
  );
}

export default HrAdministrationStaffAttendance