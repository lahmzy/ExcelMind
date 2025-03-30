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

  
 
 const [filterOptions, setFilterOptions] = useState<{date:string,classLevelId:string,log:string}>({
  date:"",
  classLevelId: "",
  log:""
})

const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
  setFilterOptions((prev) => ({
    ...prev,
    [name]: value,
  }));
};


 
  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect name='date' options={dateOptions} label="Today:" onChange={(e) => handleFilterOptions("date", e.target.value)} />
        <CustomSelect
          options={transformedArms}
          label="Class"
          onChange={(e) => handleFilterOptions("classLevelId", e.target.value)}
        />
        <CustomSelect options={logOptions} label="Log:" onChange={(e) => handleFilterOptions("log", e.target.value)} />
      </header>
      <main className="pl-3 flex gap-7">
        <StudentsAttendanceTable filterOptions={filterOptions} />
        <AttendancePieGauge />
      </main>
    </div>
  );
}

export default StudentsAttendance