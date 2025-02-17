import React from 'react'
import dammyNuel from "../../../../public/images/nuel.png"
import Image from 'next/image'
import { More } from 'iconsax-react'

const DirectMessages = () => {
  return (
    <div className='px-4 rounded-[10px] border border-grey-200 flex justify-between items-center'>
        <header className='bg-background py-3'>
            <div className='flex gap-2 items-center w-[36px] h-[36]'>
                <Image src={dammyNuel} alt="dammy" />
                <div className='flex flex-col gap-2'>
                <h2 className='font-bold text-em-black'>Dammy Nuel</h2>
                <div className='flex items-center gap-2'>
                    <span className={`bg-success-green w-[6px] h-[6px] inline-block rounded-full`}></span>
                    <span className='text-xs font-medium'>Online</span>
                </div>
            </div>
            </div>
            <More className='rotate-90' color='#000' />
        </header>
    </div>
  )
}

export default DirectMessages