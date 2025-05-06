import { useQuery,gql } from "@apollo/client";
import { OrganizationSubject } from "./useStudentSubject";

type NotificationType = 'EMAIL' | 'IN_APP' | 'PUSH' | 'SMS' | 'WHATSAPP';

interface ClassArmType {
    id: string;
    classArmName: string;
  }

interface ClassLevelType {
    id: string;
    className: string;
    classArms: ClassArmType[];
  }

  interface SimpleUserType {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatarUrl: string;
  }

  interface OptionType {
    id: string;
    text: string;
  }

  export interface StudentAssignmentQuestionType {
    id: string;
    mediaType?: string;
    mediaUrl?: string;
    name: string;
    options: OptionType[];
    orderIndex: number;
    questionType: string;
  }

  interface TermType {
    id?: string; 
    startDate: string;
    endDate: string;  
    termPlacementPosition: number;
  }

export interface StudentAssignmentType {
  applicableClasses: ClassLevelType[];
  author: SimpleUserType;
  dueDate?: string;
  id: string;
  mode: string;
  name: string;
  notificationChannels: NotificationType[];
  points: number;
  questions: StudentAssignmentQuestionType[];
  subject?: OrganizationSubject;
  term?: TermType;
}

interface StudentGetAssignments {
  data: StudentAssignmentType[];
  message: string;
  status: string;
}

interface StudentGetAssignmentsResponse {
  student_getAssignments: StudentGetAssignments;
}


const STUDENT_GET_ASSIGNMENTS = gql`
 query Student_getSubjects($subjectId: String!) {
  student_getAssignments(subjectId: $subjectId) {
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
      questions {
        id
        mediaType
        mediaUrl
        name
        orderIndex
        questionType
        options {
          id
          text
        }
      }
      subject {
        id
        code
        applicableClasses {
          classArmName
          className
        }
        description
        isCompulsory
        passMark
        subjectName
        teachers {
          admissionNumber
          fullName
          firstName
          isHRComplete
          lastName
          phoneNumber
          state
        }
      }
      term {
        
      }
    }
  }
}
`

interface Options {
    subjectId?: string
}

const useStudentGetAssignments = ({subjectId}:Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetAssignmentsResponse>(STUDENT_GET_ASSIGNMENTS, {
         variables: {
           filters: {
             subjectId:subjectId,
           },
         },
       });
 
       return {
         loading,
         refetch,
         error,
         data: data?.student_getAssignments?.data ?? [] ,
         message: data?.student_getAssignments?.message,
         status: data?.student_getAssignments?.status,
       };

};

export default useStudentGetAssignments;
