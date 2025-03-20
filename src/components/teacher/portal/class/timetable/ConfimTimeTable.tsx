import React, { FC } from 'react'
import { Information } from 'iconsax-react'

interface confirmTimeTableProps {
 handleRejectOpen: () => void


}
const ConfimTimeTable:FC<confirmTimeTableProps> = ({handleRejectOpen}) => {
  return (
    <div className='bg-background rounded-[8px] p-2 flex flex-col gap-[10px]'>
      <div className='flex gap-3 bg-primary-teal-100 rounded-[5px] p-3'>
        <Information size={16} color="#08CCD5" />
        <p className='text-sm font-normal text-em-black max-w-[449px]'>Approve if the schedule works for you, flag a conflict if you’re unavailable, or suggest an alternative time.</p>
      </div>
      <div className='px-3 h-[45px] border border-grey-300 rounded-[5px] flex items-center gap-2'>
        <input type='checkbox' className='w-4 h-4 inline-block' />
        <h3 className='text-em-black font-bold text-sm'>Approve Schedule</h3>
      </div>
      <div onClick={handleRejectOpen} className='px-3 h-[45px] cursor-pointer border border-grey-300 rounded-[5px] flex items-center gap-2'>
        <Information size={16} color="#DB4A35" />
        <h3  className='text-em-black font-bold text-sm'>Flag Conflict</h3>
      </div>
    
    </div>
  )
}

export default ConfimTimeTable
