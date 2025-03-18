import { gql, useQuery } from "@apollo/client";

export interface Events {
  classLevels: {
    className: string;
  }[];
  createdBy: {
    firstName: string;
    id: string;
    lastName: string;
  };
  date: string;
  description: string;
  endTime: string;
  eventBannerUrl: string;
  id: string;
  isRecurring: boolean;
  location: string;
  parentClassLevelIds: { className: string }[];
  startTime: string;
  title: string;
  recurrenceType: string;
  repeatDates: string[];
  repeatDays: string[];
  repeatInterval: string;
  repeatUntil: string;
  sendAs: string[];
  skipWeekends: boolean;
  studentClassLevelIds: { className: string }[];
  teacherClassLevelIds: { className: string }[];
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
        classLevels {
          className
        }
        createdBy {
          firstName
          id
          lastName
        }
        date
        description
        endTime
        eventBannerUrl
        isRecurring
        location
        startTime
        title
        id
        parentClassLevelIds {
          className
        }
        recurrenceType
        repeatDates
        repeatDays
        repeatInterval
        repeatUntil
        sendAs
        skipWeekends
        studentClassLevelIds {
          className
        }
        teacherClassLevelIds {
          className
        }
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
