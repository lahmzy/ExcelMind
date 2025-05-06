export interface APIResponse {
  message: string;
  status: string;
}

export interface TimetableConflictMeta {
  alternativeDay: string;
  alternativePeriodId: string;
  alternativeTime: string;
  conflictingPeriods: {
    endTime: string;
    id: string;
    startTime: string;
    subjectId: string;
    teacherId: string;
  }[];
  reasonForUnavailability: string;
  rejected: boolean;
  rejectionReason: string;
}
