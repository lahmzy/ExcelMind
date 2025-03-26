import { gql } from "@apollo/client";

export const CREATE_TIMETABLE_STRUCTURE = gql`
  mutation Admin_createTimetableStructure($createTimetableInput: CreateTimetableStructureInput!) {
    admin_createTimetableStructure(createTimetableInput: $createTimetableInput) {
      data {
        assemblyDays
        assemblyEndTime
        assemblyStartTime
        breakPeriods {
          endTime
          name
          startTime
        }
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

export const CREATE_TIMETABLE_CONFIG = gql`
  mutation Admin_createTimetableConfig($createTimetableInput: CreateTimetableConfigInput!) {
    admin_createTimetableConfig(createTimetableInput: $createTimetableInput) {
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
