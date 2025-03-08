import React, { useState,FC } from 'react'
import { Information, TickSquare,Stop } from 'iconsax-react'
import { Button } from '@/components/ui/button'

interface ChangeResultVerdictProp {
    handleClose:() => void
}

const ChangeResultVerdict:FC<ChangeResultVerdictProp> = ({handleClose}) => {
    const [verdict,setVerdict] = useState<string>("Pass")

    const finalVerdict = ["Pass","Fail"]
  return (
    <div className='px-8 py-12'>
      <h2 className='text-lg font-bold text-em-black border-b border-b-grey-200 pb-4'>Change Class Verdict</h2>
      <main className='flex flex-col gap-6 pt-6'>
        <div className='flex items-center gap-2 bg-[#E1F8F9] rounded-[5px] p-3'>
          <Information color='#08CCD5' size={16} />
          <p className='text-em-black font-normal text-sm'>Changing the students result verdict will override the teachers decision and update the final record</p>
        </div>
        <div className='flex flex-col gap-2'>
         {finalVerdict.map((item,index) => (
            <div key={index} onClick={() => setVerdict(item)} className='max-w-[294px] flex items-center gap-2 h-[45px] rounded-[5px] border border-grey-200 px-3'>
              {verdict === item ? <TickSquare size={16} color="#4BB543" /> : <Stop size={16} color="#8999A9" />}<span className='inline-block text-em-black font-semibold text-sm'>{item}</span>
            </div>
         ))}
        </div>
        <div className='flex flex-col gap-2'>
            <label className='font-medium text-base text-grey-500'>Reason for result Change</label>
            <textarea rows={6} placeholder='e.g. Matthew doesn’t have C.A scores for Mathematics' className="min-h-[130px] border border-gray-200 rounded-5px p-4 placeholder:text-grey-500 font-medium text-base rounded-[5px]  " />
        </div>
        <div className='flex items-center gap-2 justify-end'>
            <Button onClick={() => handleClose()} className='h-[50px] px-4 text-primary-blue-300 rounded-[5px] bg-background border border-grey-200 text-sm font-medium hover:text-backgroud'>Cancel</Button>
            <Button className='h-[50px] px-4 rounded-[5px] bg-primary-blue-300 text-background text-sm font-medium'>Update and send to teacher</Button>
        </div>
      </main>
    </div>
  )
}

export default ChangeResultVerdict
