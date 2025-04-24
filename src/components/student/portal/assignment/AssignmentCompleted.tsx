import React from 'react'
import book from "../../../../../public/images/book.png"
import Image from 'next/image'

const AssignmentCompleted = () => {
  return (
    <div className="bg-[url('/images/assignmentCompletedBg.png')] object-cover bg-no-repeat">
      <header className='flex flex-col items-center gap-[9px]'>
        <Image src={book} alt="book" className='w-[150px] h-[150px]' />
        <p className='text-lg font-medium text-foreground'>You have completed Assignment One</p>
      </header>
      <main>
        <h1 className='font-bold text-2xl'>Mathematics</h1>
        <div>
            <p className='text-[#6F66DA] font-bold text-base'>Overall Progress</p>
        </div>
      </main>
    </div>
  )
}

export default AssignmentCompleted
