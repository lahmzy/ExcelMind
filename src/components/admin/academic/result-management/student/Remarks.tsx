import React,{FC} from 'react'
import TeachersRemark from './TeachersRemark'
import AddRemark from './AddRemark'

interface RemarksProp {
  classLevelId: string
  studentId:string
}

const Remarks:FC<RemarksProp> = ({classLevelId,studentId}) => {
  return (
    <div className='flex gap-4 mt-4'>
      <TeachersRemark disabled />
      <AddRemark role="admin" classLevelId={classLevelId} studentId={studentId} />
    </div>
  )
}

export default Remarks
