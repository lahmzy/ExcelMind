import React from 'react'
import { StudentAssignmentType } from './useStudentGetAssignments';
import { gql,useQuery } from '@apollo/client';


interface StudentGetAssignment {
    data: StudentAssignmentType[];
    message: string;
    status: string;
  }
  
  interface StudentGetAssignmentsResponse {
    student_getAssignment: StudentGetAssignment;
  }


const STUDENT_GET_ASSIGNMENT = gql`
 query Student_getAssignment($assignmentId: String!) {
  student_getAssignment(assignmentId: $assignmentId) {
    message
    status
    data {
      applicableClasses {
        className
        id
        classArms {
          classArmName
          id
        }
      }
      author {
        avatarUrl
        email
        firstName
        id
        lastName
      }
      dueDate
      id
      mode
      name
      notificationChannels
      points
      term {
        endDate
        id
        name
        termPlacementPosition
        startDate
      }
      subject {
        code
        description
        id
        isCompulsory
        passMark
        subjectName
        applicableClasses {
          classArmName
          className
        }
      }
      questions {
        id
        mediaType
        mediaUrl
        name
        options {
          text
          id
        }
        orderIndex
        questionType
      }
    }
  }
}
`


interface Options {
    assignmentId?: string
}

const useStudentGetAssignment = ({assignmentId}:Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetAssignmentsResponse>(STUDENT_GET_ASSIGNMENT, {
          variables: {
            filters: {
              assignmentId:assignmentId,
            },
          },
        });
  
        return {
          loading,
          refetch,
          error,
          data: data?.student_getAssignment?.data ?? [] ,
          message: data?.student_getAssignment?.message,
          status: data?.student_getAssignment?.status,
        };
}

export default useStudentGetAssignment
