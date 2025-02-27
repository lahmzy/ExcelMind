import React, { FC } from 'react'
import { Button } from '@/components/ui/button'

interface SubjectCardProps {
    subjectName: string
    currentSubject?: string
    handleSubjectChange?:(item:string) => void
}

const SubjectCard:FC<SubjectCardProps> = ({subjectName,currentSubject,handleSubjectChange}) => {
  return (
     <Button onClick={() => handleSubjectChange?.(subjectName)} className={` hover:text-background rounded-sm text-sm font-medium px-4 h-6 bg-background ${currentSubject === subjectName ? "bg-primary-blue-300 text-background" : "text-primary-blue-300 bg-background"} border-grey-300 border-[0.5px]`}>{subjectName}</Button>
  )
}

export default SubjectCard