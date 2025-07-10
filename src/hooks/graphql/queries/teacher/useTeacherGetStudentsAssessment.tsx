import React from 'react'
import { gql, useQuery } from '@apollo/client';
import { AssessmentEntryType, AssessmentType } from '@/types/assessment';

interface StudentAssessmentSummary {
  id: string;
  fullName: string;
  email: string;
  admissionNumber: string;
  avatarUrl: string;
  assignmentsGiven: number;
  completedAssignments: number;
  overallScore: number;
  remark: string;
}


interface PaginatedStudentAssessments {
  items: StudentAssessmentSummary[];
  page: number;
  total: number;
  totalPages: number;
}

interface TeacherGetStudentsAssessment {
    data: PaginatedStudentAssessments;
    message: string;
   status: string;
}

interface TeacherGetStudentsAssessmentResponse {
  teacher_getStudentAssessments: TeacherGetStudentsAssessment;
}


const TEACHER_GET_STUDENTS_ASSESSMENT = gql`
 query Teacher_getStudentAssessments($input: GetStudentAssessmentsInput!, $paginationArgs: OffsetPaginationArgs!) {
  teacher_getStudentAssessments(input: $input, paginationArgs: $paginationArgs) {
    message
    status
    data {
      totalPages
      total
      page
      items {
        admissionNumber
        assignmentsGiven
        avatarUrl
        email
        fullName
        id
        overallScore
        remark
        completedAssignments
      }
    }
  }
}
`

interface Options{
    termId:string
    classLevelId:string
    search?:string
    assessmentType: AssessmentEntryType
    paginationArgs?:{
        page:number,
        pageSize:number
    }
}

const useTeacherGetStudentsAssessment = ({termId,classLevelId,search,assessmentType,paginationArgs}:Options) => {

     const { data, loading, error, refetch } = useQuery<TeacherGetStudentsAssessmentResponse>(TEACHER_GET_STUDENTS_ASSESSMENT, {
              variables: {
                input:{
                    termId,
                    classLevelId,
                    assessmentType,
                    search
                },
                paginationArgs
              },
              skip: !termId || !termId || !assessmentType
            });
          
           
            return {
              loading,
              refetch,
              error,
              data: data?.teacher_getStudentAssessments?.data?.items ?? [],
              message: data?.teacher_getStudentAssessments?.message,
              status: data?.teacher_getStudentAssessments?.status,
            };
 
}

export default useTeacherGetStudentsAssessment
