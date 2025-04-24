import React,{FC, useState} from 'react'
import { RecordCircle } from 'iconsax-react'
import { Button } from '@/components/ui/button'
import { ArrowLeft2 } from 'iconsax-react'
import ControlledModal from '@/components/modal/ControlledModal'

interface QuestionCardProp {
    questionTitle: string
    options:{label:string,value:string}[]
}

const QuestionCard:FC<QuestionCardProp> = ({questionTitle,options}) => {

    const [optionValue,setOptionValue] = useState("")

    
  return (
    <div className='w-full bg-background rounded-[25px] px-7 pt-[23px] pb-[43px] flex flex-col gap-4'>
      <h2>{questionTitle}</h2>
      <main className='flex flex-col gap-[15px]'>
        {options.map((item,index) => (
            <div key={index} className={`flex justify-between items-center text-sm ${optionValue === item.value ? "text-[#094989] border-[#094989]" : " text-em-black border-grey-200"} border rounded-[12px] p-5`}>
                <p className={``}>{item.label}</p>
                <RecordCircle onClick={() => setOptionValue(item.value)} size={18} color={optionValue === item.value ? "#094989" : "#AFBDCA"} />
            </div>
        ))}
      </main>
      <footer className='mt-3 flex flex-col gap-3'>
        <p className='text-center text-base font-medium'>6/36</p>
        <div className='flex flex-col sm:flex-row gap-2 justify-center'>
            <Button className='flex items-center gap-2 border border-[#094989] bg-background sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px]'>
                <ArrowLeft2 size={16} color="#094989" />
                <span className='text-[#094989] text-base'>Previous Question</span>
            </Button>
            <Button className='text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px]'>
                Next
            </Button>
        </div>
      </footer>
    </div>
  )
}

export default QuestionCard
