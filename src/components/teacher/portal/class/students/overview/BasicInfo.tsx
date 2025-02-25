import React from 'react'
import { basicInfo } from '../../classData'
import BasicProfileDetailOverviewCard from '../BasicProfileDetailOverviewCard'

const BasicInfo = () => {
  return (
    <div className='overview-shadow px-4 py-2 flex flex-col gap-8 rounded-[8px]'>
     <h2 className='text-em-black font-medium text-sm'>Basic Info:</h2>
     <div className='flex flex-col gap-4'>
        {basicInfo.map((item,index) => (
            <BasicProfileDetailOverviewCard key={index} definitionTerm={item.label} definitionData={item.value} />
        ))}
     </div>
    </div>
  )
}

export default BasicInfo