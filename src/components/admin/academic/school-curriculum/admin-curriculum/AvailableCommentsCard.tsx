import Image, { StaticImageData } from 'next/image'
import React, { FC } from 'react'
import jacob from "../../../../../../public/images/jacobJones.png"
import { ArrowRight2 } from 'iconsax-react'
import { truncate } from '@/lib/utils'
import moment from 'moment'

interface AvailableCommentsCardProps {
    avatarUrl: string | StaticImageData
    commentDate:string
    name:string
    comment:string
    handleOpenModal: (state: boolean) => void
}

const AvailableCommentsCard:FC<AvailableCommentsCardProps> = ({avatarUrl,commentDate,name,comment,handleOpenModal}) => {
  return (
    <div className='flex items-center gap-2 bg-[#F2F5F8] rounded-[5px] p-3 justify-between'>
      <div className='w-[96%] flex flex-col gap-2'>
        <header className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
                <Image src={avatarUrl || jacob} alt="avatarr image" width={24} height={24} className='size-6' />
                <h2 className='text-sm font-bold text-em-black'>{name}</h2>
            </div>
            <span className='inline-block text-grey-500 text-xs'>{moment(commentDate).format("DD-MM-YYYY")}</span>
        </header>
        <p className='text-grey-500 font-medium text-sm'> {truncate(comment,56)}</p>
      </div>
      <ArrowRight2 onClick={() => handleOpenModal(true)} size={16} color='#302F37' />
    </div>
  )
}

export default AvailableCommentsCard
