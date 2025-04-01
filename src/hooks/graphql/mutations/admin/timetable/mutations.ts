import { gql } from "@apollo/client";

export const CREATE_TIMETABLE_STRUCTURE = gql`
  mutation Admin_createTimetableStructure($createTimetableStructureInput: CreateTimetableStructureInput!) {
    admin_createTimetableStructure(createTimetableStructureInput: $createTimetableStructureInput) {
      data {
        assemblyDays
        assemblyEndTime
        assemblyStartTime
        breakPeriods {
          endTime
          name
          startTime
        }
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

export const CREATE_ASSESSMENT_TIMETABLE_CONFIG = gql`
  mutation Admin_createAssessmentTimetable($createAssessmentTimetableInput: GenerateAssessmentTimetableInput!) {
    admin_createAssessmentTimetable(createAssessmentTimetableInput: $createAssessmentTimetableInput) {
      message
      status
    }
  }
`;

export const CREATE_ASSESSMENT_TIMETABLE_STRUCTURE = gql`
  mutation Admin_createAssessmentTimetableStructure($createAssessmentTimetableInput: CreateAssessmentTimetableStructureInput!) {
    admin_createAssessmentTimetableStructure(createAssessmentTimetableInput: $createAssessmentTimetableInput) {
      data {
        assessmentDate
        assessmentType
        assignSubjectTeachersAsInvigilator
        autoAssignInvigilators
        classIds
        classes {
          classArmName
          className
        }
        endDate
        endTime
        id
        invigilatorIds
        invigilators {
          admissionNumber
          assignedClasses {
            classArmName
            className
          }
          avatarUrl
          classArm {
            classArmName
            className
          }
          classLevel {
            classArmName
            className
          }
          classTeacherFor {
            classArmName
            className
          }
          country
          firstName
          fullName
          isHRComplete
          lastName
          phoneNumber
          state
          timeZone
        }
        numberOfSubjectsPerDay
        startDate
        startTime
        subjectIds
        subjects {
          applicableClasses {
            classArmName
            className
          }
          code
          description
          id
          isCompulsory
          passMark
          subjectName
          teachers {
            admissionNumber
            avatarUrl
            country
            firstName
            fullName
            isHRComplete
            lastName
            phoneNumber
            state
            timeZone
          }
        }
        timeAllocationPerSubject
        useSameScheduleForAllClasses
      }
      message
      status
    }
  }
`;
