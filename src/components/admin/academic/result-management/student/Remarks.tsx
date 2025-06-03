import React,{FC} from 'react'
import TeachersRemark from './TeachersRemark'
import AddRemark from './AddRemark'
import useAdminGetStudentResultDetail from '@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail'
import { useParams } from 'next/navigation'

interface RemarksProp {
  classLevelId: string
  studentId:string
}

const Remarks:FC<RemarksProp> = ({classLevelId,studentId}) => {

  const params = useParams<{ resultId: string }>()
  const { data, loading } = useAdminGetStudentResultDetail({ resultId: params?.resultId })


  return (
    <div className='flex gap-4 mt-4'>
      <TeachersRemark teacherSignatureUrl={data?.teacherRemark?.signature} initialRemark={data?.teacherRemark?.remark || "Good behaviour"} disabled />
      <AddRemark adminSignature={data?.adminRemark?.signature||""} role="admin" classLevelId={classLevelId} studentId={studentId} initialRemark={data?.adminRemark?.remark || ""} />
    </div>
  )
}

export default Remarks
