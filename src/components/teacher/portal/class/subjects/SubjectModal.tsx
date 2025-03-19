import React, { FC } from 'react'
import { SubjectsAccordion } from './SubjectsAccordion'

interface SubjectModalProp {
    subjectName: string
}

const SubjectModal:FC<SubjectModalProp> = ({subjectName}) => {
  return (
    <div className='px-4 py-8'>
      <header className=' border-b border-b-grey-300 pb-2 text-2xl font-bold text-em-black'>{subjectName}</header>
      <main className='pt-4'>
        <SubjectsAccordion />
      </main>
    </div>
  )
}

export default SubjectModal
