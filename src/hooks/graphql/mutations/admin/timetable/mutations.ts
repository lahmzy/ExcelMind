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

export const UPDATE_TIMETABLE_STRUCTURE = gql`
  mutation Admin_updateTimetableStructure($updateTimetableStructure: UpdateTimetableStructureInput!) {
    admin_updateTimetableStructure(updateTimetableStructure: $updateTimetableStructure) {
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

export const EDIT_TIMETABLE_CONFIG = gql`
  mutation Admin_updateTimetableConfig($updateTimetableConfig: UpdateTimetableConfigInput!) {
    admin_updateTimetableConfig(updateTimetableConfig: $updateTimetableConfig) {
      message
      status
    }
  }
`;

export const GENERATE_TIMETABLE = gql`
  mutation CreateTimetable($createTimetableInput: GenerateTimetableInput!) {
    createTimetable(createTimetableInput: $createTimetableInput) {
      data {
        academicSessionId
        days {
          day
          id
          periods {
            day {
              day
              id
            }
            endTime
            id
            isFreePeriod
            startTime
            subject {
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
                id
                lastName
                phoneNumber
                state
                timeZone
                classLevel {
                  classArmName
                  className
                }
              }
            }
            subjectId
            teacher {
              admissionNumber
              assignedClasses {
                classArmName
                className
              }
              avatarUrl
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
              id
              lastName
              phoneNumber
              state
              subjects {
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
              timeZone
            }
          }
        }
        id
        isForAllArms
        status
      }
      message
      status
    }
  }
`;

export const EDIT_TIMETABLE = gql`
  mutation EditTimetable($editTimetableInput: EditTimetableInput!) {
    editTimetable(EditTimetableInput: $editTimetableInput) {
      data {
        academicSessionId
        days {
          day
          id
          periods {
            endTime
            id
            isFreePeriod
            startTime
            subject {
              code
              description
              id
              isCompulsory
              passMark
              subjectName
              teachers {
                avatarUrl
                country
                firstName
                fullName
                id
                lastName
                phoneNumber
                state
                timeZone
              }
            }
            subjectId
            teacher {
              admissionNumber
              assignedClasses {
                classArmName
                className
              }
              avatarUrl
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
              id
              lastName
              phoneNumber
              state
              subjects {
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
                  lastName
                  phoneNumber
                  state
                  timeZone
                }
              }
              timeZone
            }
          }
        }
        id
        isForAllArms
        status
      }
      message
      status
    }
  }
`;

export const CREATE_ASSESSMENT_TIMETABLE = gql`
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
        classes {
          classArmName
          className
        }
        endDate
        endTime
        id
        invigilators {
          firstName
          fullName
          id
          lastName
        }
        numberOfSubjectsPerDay
        organizationId
        startDate
        startTime
        subjects {
          id
          subjectName
        }
        timeAllocationPerSubject
        useSameScheduleForAllClasses
      }
      message
      status
    }
  }
`;

export const EDIT_ASSESSMENT_TIMETABLE_STRUCTURE = gql`
  mutation Admin_updateAssessmentTimetableStructure(
    $updateAssessmentTimetableStructure: UpdateAssessmentTimetableStructureInput!
  ) {
    admin_updateAssessmentTimetableStructure(updateAssessmentTimetableStructure: $updateAssessmentTimetableStructure) {
      message
      status
    }
  }
`;

export const GENERATE_ASSESSMENT_TIMETABLE = gql`
  mutation Admin_createAssessmentTimetable($createAssessmentTimetableInput: GenerateAssessmentTimetableInput!) {
    admin_createAssessmentTimetable(createAssessmentTimetableInput: $createAssessmentTimetableInput) {
      data {
        items {
          classId
          className
          timetable {
            classId
            className
            subjects {
              date
              endTime
              formattedDate
              formattedTime
              invigilators {
                id
                name
              }
              startTime
              status
              subjectId
              subjectName
              timetableId
            }
          }
        }
      }
      message
      status
    }
  }
`;

export const UPDATE_ASSESSMENT_TIMETABLE = gql`
  mutation Admin_updateAssessmentTimetable($timetableId: String!, $updates: UpdateAssessmentTimetableInput!) {
    admin_updateAssessmentTimetable(timetableId: $timetableId, updates: $updates) {
      data {
        classLevel {
          classArmName
          className
        }
        date
        endTime
        id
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
          subjects {
            code
            description
            id
            isCompulsory
            passMark
            subjectName
          }
          timeZone
        }
        startTime
        status
        subject {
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
        timetable {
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
          numberOfSubjectsPerDay
          startDate
          startTime
          subjectIds
          timeAllocationPerSubject
          useSameScheduleForAllClasses
        }
        timetableId
      }
      message
      status
    }
  }
`;

export const DELETE__TIMETABLE = gql`
  mutation Admin_deleteTimetable($adminDeleteTimetableId: String!) {
    admin_deleteTimetable(id: $adminDeleteTimetableId) {
      message
      status
    }
  }
`;
export const DELETE_ASSESSMENT_TIMETABLE_STRUCTURE = gql`
  mutation Admin_deleteAssessmentTimetableStructure($adminDeleteAssessmentTimetableStructureId: String!) {
    admin_deleteAssessmentTimetableStructure(id: $adminDeleteAssessmentTimetableStructureId) {
      message
      status
    }
  }
`;
