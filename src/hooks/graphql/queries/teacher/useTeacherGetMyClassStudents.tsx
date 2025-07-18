import { gql,useQuery } from '@apollo/client';
import React from 'react'


interface PaginatedMyClassStudents {
  items: MyClassStudent[];
  metadata: OffsetMetadata;
}


export interface MyClassStudent {
  admissionNumber?: string; // optional
  avatarUrl?: string; // optional
  avgAttendancePercentage?: number; // optional
  email: string;
  fullName: string;
  id: string;
  lastResultPosition?: number; // optional
  phoneNumber?: string; // optional
}



interface OffsetMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}


interface TeacherGetMyClassStudents {
data:PaginatedMyClassStudents,
 message:string
 status:string
}

interface TeacherGetMyClassStudentsResponse {
 teacher_getMyClassStudents:TeacherGetMyClassStudents
}

const TEACHER_GET_MY_CLASS_STUDENT_RESPONSE = gql`
 query Teacher_getMyClassStudents($classLevelId: String!, $paginationArgs: OffsetPaginationArgs!, $termId: String) {
  teacher_getMyClassStudents(classLevelId: $classLevelId, paginationArgs: $paginationArgs, termId: $termId) {
    status
    message
    data {
      metadata {
        hasNextPage
        hasPreviousPage
        page
        pageSize
        totalItems
        totalPages
      }
      items {
        admissionNumber
        avatarUrl
        avgAttendancePercentage
        email
        fullName
        id
        lastResultPosition
        phoneNumber
      }
    }
  }
}
`

interface Options {
 classLevelId: string
 termId:string
 paginationArgs?:{
    page:number,
    pageSize:number
 }
}

const  useTeacherGetMyClassStudents = ({classLevelId,termId,paginationArgs}:Options) => {
    const { data, loading, error, refetch } = useQuery<TeacherGetMyClassStudentsResponse>(TEACHER_GET_MY_CLASS_STUDENT_RESPONSE, {
            variables: {
              classLevelId,
              termId,
              paginationArgs: paginationArgs
            },
            skip: !classLevelId || !termId,
          });
        
          
          return {
            loading,
            refetch,
            error,
            data: data?.teacher_getMyClassStudents?.data?.items ?? [],
            message: data?.teacher_getMyClassStudents?.message,
            status: data?.teacher_getMyClassStudents?.status,
          };
}

export default useTeacherGetMyClassStudents
