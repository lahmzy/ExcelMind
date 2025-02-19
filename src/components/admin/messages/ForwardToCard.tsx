import React, { FC } from 'react'
import { X } from 'lucide-react'

export interface ForwardToProps {
    id: string,
    label: string
    handleRemove?:(id:string) => void
}

const ForwardToCard:FC<ForwardToProps> = ({id,label,handleRemove}) => {
  return (
    <div className='flex items-center gap-2 border border-[#F48C06] bg-[#F48C0633] px-2 py-1 rounded-full'>
        <p className='text-em-black font-medium text-[10px]'>{label}</p>
        <X className='h-3 w-3 text-foreground font-medium' onClick={() => handleRemove?.(id)} />
    </div>
  )
}

export default ForwardToCard