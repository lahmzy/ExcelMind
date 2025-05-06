import { gql, useQuery } from "@apollo/client";

export interface TimetableStructureQueryData {
  assemblyDays: string[];
  assemblyEndTime: string;
  assemblyStartTime: string;
  breakPeriods: {
    endTime: string;
    name: string;
    startTime: string;
  }[];
  classLevelId: string;
  id: string;
  isDefault: boolean;
  schoolActivitiesEndTime: string;
  schoolActivitiesStartTime: string;
  schoolDays: string[];
  totalPeriodsPerDay: number;
}

interface QueryResponse {
  data: TimetableStructureQueryData[];
  message: string;
  status: string;
}

interface Response {
  admin_getTimetableStructures: QueryResponse;
}

export const GET_TIMETABLE_STRUCTURE = gql`
  query Admin_getTimetableStructures {
    admin_getTimetableStructures {
      data {
        assemblyDays
        assemblyEndTime
        assemblyStartTime
        breakPeriods {
          endTime
          name
          startTime
        }
        classLevelId
        id
        isDefault
        schoolActivitiesEndTime
        schoolActivitiesStartTime
        schoolDays
        totalPeriodsPerDay
      }
      message
      status
    }
  }
`;

export const useTimetableStructures = () => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TIMETABLE_STRUCTURE, {
    fetchPolicy: "network-only",
  });
  return {
    data: data?.admin_getTimetableStructures?.data,
    message: data?.admin_getTimetableStructures?.message,
    status: data?.admin_getTimetableStructures?.status,
    isLoading: loading,
    error,
    refetch,
  };
};
