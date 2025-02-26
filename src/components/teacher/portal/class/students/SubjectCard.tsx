import React, { FC } from 'react'
import { Button } from '@/components/ui/button'

interface SubjectCardProps {
    subjectName: string
}

const SubjectCard:FC<SubjectCardProps> = ({subjectName}) => {
  return (
     <Button className="text-primary-blue-300 hover:text-background rounded-sm text-sm font-medium px-4 h-6 bg-background border-grey-300 border-[0.5px]">{subjectName}</Button>
  )
}

export default SubjectCard