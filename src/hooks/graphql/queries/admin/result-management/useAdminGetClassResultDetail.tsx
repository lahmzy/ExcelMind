import { gql,useQuery } from '@apollo/client';
export type ClassResultStatus =
  | 'APPROVED'
  | 'AWAITING_FEEDBACK'
  | 'NO_SUBMISSION'
  | 'PENDING_REVIEW'
  | 'DISAPPROVE';

interface TeacherSummary {
  avatarUrl?: string;
  fullName: string;
}


export interface StudentSummary {
  id: string;            
  fullName: string;     
  avatarUrl?: string;    
}

export interface ClassLeaderboardEntry {
  overallScore: number;
  position: number;
  student: StudentSummary;
}

 export interface ClassInfo {
  name: string;
  resultCompletionPercentage: number;
  status: ClassResultStatus;
  teacher: TeacherSummary;
  totalStudents: number;
}

export interface ClassPerformanceSummary {
  averageScore: number;
  gradeBands: GradeBandDistribution[];
}

export interface GradeBandDistribution {
  count: number;         
  label: string;         
  range: string;         
  subjectCount: number; 
}


interface SubjectScore {
  subject: string;     
  caScore: number;     
  examScore: number;   
  totalScore: number;  
  maxScore?: number;  
}

export interface StudentClassResult {
  student: StudentSummary;
  classPosition: number;
  grade: string;
  overallScore: number;
  remark: string;
  subjectScores: SubjectScore[];
}


export interface ClassResultDetails {
  classInfo: ClassInfo;
  classLeaderboard: ClassLeaderboardEntry[];
  performanceSummary: ClassPerformanceSummary;
  studentsResults: StudentClassResult[];
}

interface AdminGetClassLevelResultDetail {
  data: ClassResultDetails;
  message: string;
  status: string;
}

interface AdminGetClassLevelResultDetailResponse {
    admin_getClassResultDetails: AdminGetClassLevelResultDetail;
}

const ADMIN_GET_CLASS_RESULT_DETAIL = gql`
query Admin_getClassResultDetails($input: ClassResultDetailsInput!) {
  admin_getClassResultDetails(input: $input) {
    message
    status
    data {
      classInfo {
        name
        resultCompletionPercentage
        status
        teacher {
          avatarUrl
          fullName
        }
        totalStudents
      }
      classLeaderboard {
        overallScore
        position
        student {
          avatarUrl
          fullName
          id
        }
      }
      performanceSummary {
        averageScore
        gradeBands {
          count
          label
          range
          subjectCount
        }
      }
      studentsResults {
        classPosition
        grade
        overallScore
        remark
        student {
          avatarUrl
          fullName
          id
        }
        subjectScores {
          caScore
          examScore
          maxScore
          subject
          totalScore
        }
      }
    }
  }
}
`

interface Options {
    classLevelId: string; 
    termId: string;   
    filters?: {grade?:string,search?:string,subject?:string};
}

const useAdminGetClassResultDetail = ({classLevelId,termId,filters}:Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetClassLevelResultDetailResponse>(ADMIN_GET_CLASS_RESULT_DETAIL, {
       variables: {
        input:{
         classLevelId,
         termId,
         filters
       }
       },
       skip: !termId||!classLevelId,
     });
   
     
   
     return {
       loading,
       refetch,
       error,
       data: data?.admin_getClassResultDetails?.data,
       message: data?.admin_getClassResultDetails?.message,
       status: data?.admin_getClassResultDetails?.status,
     };

};

export default useAdminGetClassResultDetail;
