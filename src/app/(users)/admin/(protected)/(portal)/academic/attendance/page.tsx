"use client"

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeTable from '@/components/admin/academic/attendance/TimeTable';
import StudentsAttendance from '@/components/admin/academic/attendance/StudentsAttendance';
import TeachersAttendance from '@/components/admin/academic/attendance/TeachersAttendance';

export const Attendance = () => {

    const tabs = [
        { id: "time-table", label: "Time Table", component: <TimeTable />},
        { id: "students-attendnce", label: "Students Attendance", component:<StudentsAttendance />},
        { id: "teachers-attendance", label: "Teachers Attendance", component:<TeachersAttendance />},
      ];
    
  return (
   <section>
    <header className='flex flex-col gap-2 px-12 pt-6'>
        <h1 className="text-2xl font-bold leading-8 text-em-black">Attendance</h1>
        <p className="text-[#566676] text-base font-normal leading-5">Appropriate subheading goes here</p>
    </header>
    <main className='mt-[31px]'>
    <Tabs className="w-full" defaultValue='time-table'>
          <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                        rounded-none px-4 data-[state=active]:text-em-black
                        data-[state=active]:bg-transparent hover:text-blue-600 font-semibold text-grey-400 text-sm transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-6 p-6">
              <div className="space-y-4">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
    </main>
   </section>
  )
}

export default Attendance
