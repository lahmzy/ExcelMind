import React from 'react'
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetClose,
    SheetTrigger,
    SheetTitle,
    SheetOverlay
  } from "@/components/ui/sheet";
import { cn } from '@/lib/utils';

interface ISheetOverlay {
    children: React.ReactNode
    content: React.ReactNode
    side: "left" | "right"
    className?: string
}

//className="bg-[#000]/90"

const SheetModal:React.FC<ISheetOverlay> = ({children,content,side,className}) => {
  return (
   <Sheet >
     <SheetTrigger asChild>
          {children}
     </SheetTrigger>
     <SheetTitle></SheetTitle>
     <SheetContent autoFocus={false} side={side} className='lg:max-w-[649px] overflow-y-scroll default-scroll'>

        {content}
     </SheetContent>
     <SheetClose asChild />
   </Sheet>
  )
}

export default SheetModal
