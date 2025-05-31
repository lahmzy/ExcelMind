import React,{FC} from 'react'
import avatar from "../../../../../../public/images/johson.png"
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { GradeCard } from './gradesData'
import GradesCard from './GradesCard'
import { useSearchParams } from 'next/navigation'
import GradeDetail from './GradeDetail'

interface GradesProps {
  avatarUrl: string
  teacherName:string
  classTeacherFor:string
  gradeCards: GradeCard[]
}

const Grades:FC<GradesProps> = ({avatarUrl,teacherName,classTeacherFor,gradeCards}) => {

 const searchParams = useSearchParams();
  const tab   = searchParams.get("tab")     || "lessons";
  const gradeId = searchParams.get("gradeId");

  if (tab === "grades" && gradeId) {
    return <GradeDetail gradeId={gradeId} />;
  }

  return (
    <div className='px-4 py-6 bg-[#CFE5FC] rounded-[8px] mt-4'>
        <div className='bg-background p-4 rounded-[8px] border border-grey-300'>
      <header className='flex items-center gap-4'>
        <Image className='w-10 h-10' src={avatarUrl || avatar} alt='teahcer avatar' width={40} height={40} />
        <div className='flex flex-col'>
         <h2 className='text-black font-medium text-base'>{teacherName||""}</h2>
         <p className='text-grey-400 text-xs font-normal'>Class Teacher of {classTeacherFor||""}</p>
        </div>
      </header>
      <main>
        <h2 className='text-black font-medium text-base mt-4'>
            Subjects Taught
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2'>
            {gradeCards.map((item,index) => (
                <GradesCard key={index} index={index} displayName={item.grade} pendingTasks={item.pendingTasks} studentCount={item.students} />
            ))}
        </div>
      </main>
    </div>
    </div>
  )
}

export default Grades
