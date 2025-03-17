import { gql, useQuery } from "@apollo/client";

export interface Events {
  classLevels: {
    className: string;
  }[];
  date: string;
  id: string;
  description: string;
  endTime: string;
  eventBannerUrl: string;
  location: string;
  startTime: string;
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
        classLevels {
          className
        }
        date
        description
        endTime
        eventBannerUrl
        location
        startTime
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
