import React,{FC} from 'react'
import { ArrowRight2, Note } from 'iconsax-react'
import { StaticImageData } from 'next/image'
import  Image  from 'next/image'
import jacob from "../../../../../public/images/jacobJones.png"
import { useAssessmentActionStore } from '@/store/teacher-assessment-store'
import { usePathname, useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'


interface SubmissionCardProp {
  studentName: string
  avatarUrl:string | StaticImageData
  status:string 
  studentEmail:string 
  score?:number | null
  isGraded:boolean
  totalQuestions?:number
  state:string
  setViewSubmissions:React.Dispatch<React.SetStateAction<boolean>>;
  submissionId:string
}

const SubmissionCard:FC<SubmissionCardProp> = ({studentName,studentEmail,avatarUrl,status,score,isGraded,state,setViewSubmissions,submissionId}) => {

  // Get status styling
  const getStatusStyle = (state:string) => {
    switch (state) {
      case 'SUBMITTED':
        return 'text-success-green font-semibold text-sm ';
      case 'NOT_SUBMITTED':
        return 'text-error-red  font-semibold text-sm ';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const {setAssessmentAction} = useAssessmentActionStore()

  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const assessmentId = searchParams.get("assessmentId")



    const handleShowAssesentAction = (actionType:"Review" | "Grade", id:string) => {
         setViewSubmissions(false)
   router.push(`${pathname}?tab=assignments&assessmnetId=${assessmentId}&submissionId=${id}`)
   setAssessmentAction(actionType,id)
  }

  return (
    <div className="bg-white px-6 py-3 duration-200">
      <div className="grid grid-cols-4 items-center gap-4">
        {/* Column 1: Student Details */}
        <div className="flex items-center space-x-3">
          <Image
            src={avatarUrl || jacob} 
            alt={`${studentName} avatar`}
            className="w-11 h-11 rounded-full object-cover bg-gray-200"
            width={44}
            height={44}
          />
          <div>
            <h3 className="font-bold text-em-black text-sm">{studentName}</h3>
            <p className="text-sm font-normal text-grey-500">{studentEmail}</p>
          </div>
        </div>

        {/* Column 2: Status */}
        <div className="flex items-center space-x-2">
          <Note color="#302F37" size={16}/>
          <span className={`${getStatusStyle(state)}`}>
            {state === 'SUBMITTED' ? 'SUBMITTED' : 'NOT SUBMITTED'}
          </span>
        </div>
        
        {/* Column 3: Score */}
        <div className="text-sm font-semibold text-em-black">
          {state === 'SUBMITTED' ? (
            !isGraded ? <span className='text-warning-yellow'>{status}</span> : (score || '')
          ) : ''}
        </div>
        
        {/* Column 4: Action */}
        <div className="flex justify-end">
          {state === 'SUBMITTED' && (
            <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold">
              {isGraded ? (
                <div className='flex gap-2 items-center'>
                  <span onClick={() => handleShowAssesentAction("Review",submissionId)}>Review</span>
                  <ArrowRight2 size={16} color="#0000EE" />
                </div>
              ) : (
                <div className='flex gap-2 items-center'>
                  <span onClick={() => handleShowAssesentAction("Review",submissionId)}>Grade</span>
                  <ArrowRight2 size={16} color="#0000EE" />
                </div>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SubmissionCard