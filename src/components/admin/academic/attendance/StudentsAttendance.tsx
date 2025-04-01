import React, { useState } from 'react'
import CustomSelect from '@/components/select/CustomSelect'
import { logOptions,dateOptions,JssArm } from './attendanceData'
import StudentsAttendanceTable from './StudentsAttendanceTable'
import AttendancePieGauge from './AttendancePieGuage'
import useClassWithArms from '@/hooks/graphql/queries/admin/useClassWithArms'

const StudentsAttendance = () => {

  const {classesWithArms} = useClassWithArms()

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`
  }));

  
 
 const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string }>({
   date: "2025-04-15",
   classLevelId: "ecb8c57f-83bb-44f0-aee8-dacee8cf6e2a",
   log: "",
 });

const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
  setFilterOptions((prev) => ({
    ...prev,
    [name]: value,
  }));
};


 
  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect defaultValue={filterOptions.date} name='date' options={dateOptions} label="Today:" onChange={(e) => handleFilterOptions("date", e.target.value)} />
        <CustomSelect
        defaultValue={filterOptions.classLevelId}
          options={transformedArms}
          label="Class"
          onChange={(e) => handleFilterOptions("classLevelId", e.target.value)}
        />
        <CustomSelect defaultValue={filterOptions.log} options={logOptions} label="Log:" onChange={(e) => handleFilterOptions("log", e.target.value)} />
      </header>
      <main className="pl-3 flex gap-7">
        <StudentsAttendanceTable filterOptions={filterOptions} />
        <AttendancePieGauge filterOptions={filterOptions} attendee="Students" />
      </main>
    </div>
  );
}

export default StudentsAttendance