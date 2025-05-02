import { gql, useQuery } from "@apollo/client";

interface ClassInfo {
  classArms: {
    id: string;
    classArmName: string;
  }[];
  className: string;
  id: string;
}

export interface Events {
  // classLevels: {
  //   className: string;
  // }[];
  createdBy: {
    firstName: string;
    id: string;
    lastName: string;
  };
  customRecurrenceUnit: string;
  date: string;
  description: string;
  endTime: string;
  eventBannerUrl: string;
  id: string;
  isRecurring: boolean;
  location: string;
  parentClassLevels: ClassInfo[];
  recurrenceType: string;
  repeatDates: string[];
  repeatDays: string[];
  repeatInterval: string;
  repeatUntil: string;
  sendAs: string[];
  skipWeekends: boolean;
  startTime: string;
  studentClassLevels: ClassInfo[];
  teacherClassLevels: ClassInfo[];
  title: string;
}

interface EventsResponse {
  data: Events[];
  message: string;
  status: string;
}

interface GetSchoolEventsResponse {
  getEvents: EventsResponse;
}

export const GET_SCHOOL_EVENTS = gql`
  query GetEvents($filters: EventFilterInput, $sort: EventSortInput) {
    getEvents(filters: $filters, sort: $sort) {
      data {
        createdBy {
          firstName
          id
          lastName
        }
        customRecurrenceUnit
        date
        description
        endTime
        eventBannerUrl
        id
        isRecurring
        location
        parentClassLevels {
          classArms {
            classArmName
            id
          }
          className
          id
        }
        recurrenceType
        repeatDates
        repeatDays
        repeatInterval
        repeatUntil
        sendAs
        skipWeekends
        startTime
        studentClassLevels {
          classArms {
            classArmName
            id
          }
          className
          id
        }
        teacherClassLevels {
          classArms {
            classArmName
            id
          }
          className
          id
        }
        title
      }
      message
      status
    }
  }
`;

type Filter = {
  endDate?: string;
  endTime?: string;
  location?: string;
  startDate?: string;
  startTime?: string;
  title?: string;
  isRecurring?: boolean;
};

type Sort = {
  field: string;
  order: "DESC" | "ASC";
};
export const useSchoolEvents = (options?: { filters?: Filter; sort?: Sort }) => {
  const { data, loading, error, refetch } = useQuery<GetSchoolEventsResponse>(GET_SCHOOL_EVENTS, {
    variables: {
      filters: options?.filters || {},
      sort: { field: options?.sort?.field || "", order: options?.sort?.order || "DESC" },
    },
    pollInterval: 12500,
    fetchPolicy: "network-only",
  });

  return {
    loading,
    refetch,
    error,
    events: data?.getEvents.data ?? [],
    message: data?.getEvents.message,
    status: data?.getEvents.status,
  };
};
