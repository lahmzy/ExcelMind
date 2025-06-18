import React from 'react'
import { AttachSquare, CloseCircle, StopCircle } from 'iconsax-react'
import { Button } from '@/components/ui/button'



const RejectLessonPlan = () => {

    
  return (
   <div className="rounded-[10px] px-6 py-8">
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <h2 className="font-bold text-2xl text-em-black">Reject Lesson Plan</h2>
        <p className="text-base font-normal text-grey-500">You are about to reject lesson plan update, Attach a feedback to rejection</p>
      </header>
      <div className="flex gap-2 items-center bg-[#F8DBD7] rounded-[5px] p-3">
        <CloseCircle size={16} color="#DB4A35" />
        <p className="text-sm font-medium text-em-black">
         You are about to reject this lesson plan update. The teacher will be notified and can make necessary corrections.  
        </p>
      </div>
      <section className="flex flex-col gap-2 mt-4">
        <h3 className="text-grey-500 text-base font-medium">Add a feedback</h3>
        <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
          <input placeholder="Send a feedback on Curriculum" className="inline-block w-full outline-none border-none" />
          <p className="flex justify-end">
            <AttachSquare color="#107FEF" size={20} />
          </p>
        </div>
        <Button className="ml-auto mt-2  bg-primary-blue-300 self-end">Reject Lesson Plan</Button>
      </section>
    </div>
  )
}

export default RejectLessonPlan
