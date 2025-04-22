import React, { FC } from 'react'

interface ClassesInfoProps {
    stats: string,
    info:string | number
}


const ClassesInfo:FC<ClassesInfoProps> = ({stats,info,}) => {
  return (
    <div className='flex flex-col gap-2 border-r border-r-grey-200 last:border-r-0 px-2 whitespace-nowrap'>
        <p className='text-sm font-medium text-em-black'>{stats}</p>
        <h3 className='text-grey-500 font-bold text-lg'>{info}</h3>
    </div>
  )
}

export default ClassesInfo