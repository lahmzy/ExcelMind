import { gql,useQuery } from '@apollo/client';



interface ApplicableClassDto {
  classArmName: string | null;
  className: string;
  id: string;
}

export interface TeacherDto {
  email: string | null;
  fullName: string | null;
  id: string | null;
}



export interface SubjectResponseDto {
 
  applicableClasses: ApplicableClassDto[]; 
  code: string | null;
  description: string | null;
  id: string;
  isCompulsory: boolean;
  message: string;
  passMark: number | null;
  status: string | null;
  subjectName: string | null;
  teachers: TeacherDto[];
}


interface TeacherGetSubjectById {
    data:SubjectResponseDto
    status:string
    message: string
}

interface TeacherGetSubjectByIdResponse {
 teacher_getSubjectById:TeacherGetSubjectById
}



const TEACHER_GET_SUBJECT_BY_ID = gql`
 query Teacher_getSubjectById($teacherGetSubjectByIdId: String!) {
  teacher_getSubjectById(id: $teacherGetSubjectByIdId) {
    status
    data {
      applicableClasses {
        classArmName
        className
        id
      }
      teachers {
        id
        fullName
        email
      }
      code
      description
      id
      isCompulsory
      passMark
      subjectName
    }
    message
  }
}
`
interface Options {
    subjectId:string
}

const useTeacherGetSubjectById = ({subjectId}:Options) => {
  const { data, loading, error, refetch } = useQuery<TeacherGetSubjectByIdResponse>(TEACHER_GET_SUBJECT_BY_ID, {
      variables: {
          teacherGetSubjectByIdId:subjectId
      },
      skip: !subjectId,
    });
  
    return {
      data: data?.teacher_getSubjectById?.data,
      message: data?.teacher_getSubjectById?.message,
      status: data?.teacher_getSubjectById?.status,
      isLoading: loading,
      error,
      refetch,
    };
}

export default useTeacherGetSubjectById
