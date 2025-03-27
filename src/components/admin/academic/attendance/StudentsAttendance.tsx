import React from 'react'
import CustomSelect from '@/components/select/CustomSelect'
import { logOptions,dateOptions,JssArm } from './attendanceData'
import StudentsAttendanceTable from './StudentsAttendanceTable'
import AttendancePieGauge from './AttendancePieGuage'
import useClassWithArms from '@/hooks/graphql/queries/admin/useClassWithArms'

const StudentsAttendance = () => {

  const {classesWithArms} = useClassWithArms()

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.classId,
    label: `${item.armTitle}`
  }));

  console.log(classesWithArms)
  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect options={dateOptions} label="Today:" />
        <CustomSelect options={transformedArms} label="Class" />
        <CustomSelect options={logOptions} label="Log:" />
      </header>
      <main className="pl-3 flex gap-7">
        <StudentsAttendanceTable />
        <AttendancePieGauge />
      </main>
    </div>
  );
}

export default StudentsAttendance