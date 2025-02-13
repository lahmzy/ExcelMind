import React from 'react'
import useTimetableStore from '@/store/attendance-store'
import CustomSelect from '@/components/select/CustomSelect'
import TimeTableDisplay from './TimeTableDisplay'

const jSSOptions = [
    {
        value:"jss-1",
        label:"JSS 1"
    },
    {
        value:"jss-2",
        label:"JSS 2"
    },
    {
        value:"jss-3",
        label:"JSS 3"
    }
]

const armOption = [
    {
        value:"gold",
        label:"Gold"
    },
    {
        value:"silver",
        label:"Silver"
    },
    {
        value:"bronze",
        label:"Bronze"
    },
]

const TimeTable = () => {
    const {selectedLevel,setSelectedLevel} = useTimetableStore()
  return (
    <div className='flex flex-col'>
``    <header className='flex items-center gap-3 px-3'>
        <div className='flex gap-3 min-h-[28px] rounded-full bg-[#FBFCFE] border p-[0.6px] pb-[1px] border-grey-200'>
            <span onClick={() => setSelectedLevel("JSS")} className={`cursor-pointer ${selectedLevel === "JSS" ? "rounded-[100px]  text-background bg-primary-blue-300" : "text-grey-400 "} inline-block font-medium text-xs px-3 py-2 h-full`}>Junior Secondary School</span>
            <span onClick={() => setSelectedLevel("SSS")} className={`cursor-pointer ${selectedLevel === "SSS" ? "rounded-[100px]  text-background bg-primary-blue-300" : "text-grey-400"} inline-block font-medium text-xs px-3 py-2 h-full`}>Senior Secondary School</span>
        </div>
        <CustomSelect options={jSSOptions} label='Class:' />
        <CustomSelect options={armOption} label='Arm:' />
      </header>
      <main className='pl-3 bg-red-500'>
        <TimeTableDisplay />
      </main>
    </div>
  )
}

export default TimeTable