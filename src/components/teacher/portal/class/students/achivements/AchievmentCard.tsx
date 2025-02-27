import React, { FC } from 'react'
import Image, { StaticImageData } from 'next/image'

export interface AchivementCardProps {
    title: string
    description: string
    image: StaticImageData
    progress:string
}

const AchievmentCard:FC<AchivementCardProps> = ({title,description,image,progress}) => {
  return (
    <div className="flex gap-2 items-center px-[10px] py-[15px] shadow-overview border rounded-lg">
      <Image src={image} alt="alt" width={50} height={50} />
      <div className="flex flex-col gap-1 grow">
        <h2 className="text-[#110C11] font-medium text-sm">{title}</h2>
        <p className="text-[#110C11BF] text-xs">{description}</p>
        <div className="flex items-center gap-2">
          <p className='rounded-full bg-[#EBEBEB] w-full h-[5px] relative'>
            <span className='block absolute inset-0 bg-[#F29E0D] rounded-full w-[20%]'></span>
          </p>
          <span className="text-xs text-primary-blue-300">{progress}</span>
        </div>
      </div>
    </div>
  )
}

export default AchievmentCard