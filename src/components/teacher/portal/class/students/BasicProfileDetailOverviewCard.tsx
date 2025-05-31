import React,{FC} from 'react'
import { cn } from '@/lib/utils'

interface BasicProfileDetailCardOverviewProp {
    definitionTerm: string
    definitionData: string
    definitionDataClassName?:string
}

const BasicProfileDetailOverviewCard:FC<BasicProfileDetailCardOverviewProp> = ({definitionTerm,definitionData,definitionDataClassName}) => {
  return (
    <div className='flex gap-2 justify-between'>
      <dt className='min-w-[160px] text-grey-500 font-normal text-sm'>{definitionTerm}</dt>
      <dd className={cn("text-em-black text-sm font-medium",definitionDataClassName)}>{definitionData}</dd>
    </div>
  )
}

export default BasicProfileDetailOverviewCard