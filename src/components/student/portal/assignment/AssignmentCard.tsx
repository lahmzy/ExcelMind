import React,{FC} from 'react'
import chalkBoard from "../../../../../public/images/Chalkboard.png"
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'
import { ArrowRight,ArrowRight2 } from 'iconsax-react'
import Link from 'next/link'

interface AssignmentCardProp {
 title: string
 questionsNumber: number
 daysLeft: string
 isCompleted?:boolean
 subjectId: string
 assessmentId:string
}

const AssignmentCard:FC<AssignmentCardProp> = ({title,daysLeft,isCompleted,questionsNumber,subjectId,assessmentId}) => {
  return (
    <div style={{ boxShadow: "0px 0px 8px 0px rgba(69, 69, 69, 0.12)" }} className='flex justify-between pt-4 pr-7 h-[127px] pl-2 rounded-[24px]'>
      <div className='flex item-center gap-[5px]'>
        <Image src={chalkBoard} className='w-[52px] h-[52px]' alt="chalk board" />
        <div className='flex flex-col gap-[10px]'>
          <p className='text-[#111A24] font-normal text-base'>{title}</p>
          <span className='inline-block text-[#6B7280] text-xs'>{questionsNumber} Questions</span>
          <span className='inline-block text-error-red font-bold'>{daysLeft} days Left</span>
        </div>
      </div>
      {isCompleted ? <CheckCircle size={15} color='#00BF71' /> : <Link href={`/student/assignment-full/${subjectId}/${assessmentId}`}>
      <ArrowRight2 size={16} color="#094989" />
      </Link> }
    </div>
  )
}

export default AssignmentCard

