import { gql, useQuery } from "@apollo/client";

interface Data {
  academicSessionId: string;
  allowBackToBackRestrictions: boolean;
  classSpecificScheduling: boolean;
  doublePeriodsAllowed: boolean;
  maxLessonsPerCoreSubject: number;
  maxLessonsPerOtherSubjects: number;
  subjectsPerClass: number;
}

interface IResult {
  data: Data;
  message: string;
  status: string;
}

interface QueryResponse {
  admin_getTimetableConfig: IResult;
}

export const GET_TIMETABLE_CONFIG = gql`
  query Admin_getTimetableConfig($filter: GetTimetableConfigInput!) {
    admin_getTimetableConfig(filter: $filter) {
      data {
        academicSessionId
        allowBackToBackRestrictions
        classSpecificScheduling
        doublePeriodsAllowed
        maxLessonsPerCoreSubject
        maxLessonsPerOtherSubjects
        subjectsPerClass
      }
      message
      status
    }
  }
`;

export const useTimetableConfig = (academicSessionId: string) => {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_TIMETABLE_CONFIG, {
    variables: {
      filter: {
        academicSessionId,
      },
    },
    skip: !academicSessionId,
  });

  return {
    data: data?.admin_getTimetableConfig.data,
    message: data?.admin_getTimetableConfig.message,
    status: data?.admin_getTimetableConfig.status,
    loading,
    error,
    refetch,
  };
};
