import { gql } from "@apollo/client";

export const TEACHER_GET_VIRTUAL_CLASSROOM_TOKEN = gql`
  mutation Teacher_getVirtualClassroomToken($input: TeacherGetVirtualClassroomTokenInput!) {
    teacher_getVirtualClassroomToken(input: $input) {
      data {
        chatToken
        roomUUID
        signalToken
        token
        userId
        whiteboardToken
        virtualClassroom {
          attendanceSessions {
            entryTime
            exitTime
            id
            username
            virtualClassroomId
          }
          attendanceThresholdPercent
          chatroomUUID
          classLevel {
            classArmName
            className
          }
          classLevelId
          createdBy {
            admissionNumber
            assessmentSubmissions {
              assessment {
                showAnswersImmediatelyAfterGrading
                showAnswersImmediatelyAfterSelection
                type
              }
              student {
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
              isEligibleForVirtualClassroom
              passMark
              subjectName
            }
            timeZone
          }
          createdById
          created_at
          description
          endTime
          forceAudioOn
          forceVideoOn
          isActive
          isRecurring
          metadata {
            attendanceRate
            attendanceStatistics
            averageAttendanceMinutes
            created_at
            extraData
            participationData
            totalStudentsAbsent
            totalStudentsPresent
            updated_at
            virtualClassroomId
          }
          name
          organization {
            defaultLocale
            defaultTimeZone
            logo
            schoolName
            schoolNameSlug
            setupCompletion
            setupProgress
          }
          organizationId
          period {
            conflictMeta {
              alternativeDay
              alternativePeriodId
              alternativeTime
              conflictingPeriods {
                endTime
                id
                startTime
                subjectId
                teacherId
              }
              reasonForUnavailability
              rejected
              rejectionReason
            }
            day {
              day
              id
              periods {
                endTime
                hasConflict
                id
                isFreePeriod
                startTime
                subjectId
              }
            }
            endTime
            hasConflict
            id
            isFreePeriod
            startTime
            subjectId
            teacher {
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
          periodId
          recordingMeta {
            recordingChannelName
            recordingResourceId
            recordingSavedFilePath
            recordingSessionId
            recordingUserIdCreated
            roomUUID
            virtualClassroomId
          }
          recurringDay
          recurringEndTime
          recurringStartTime
          roomUUID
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
            isEligibleForVirtualClassroom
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
          subjectId
          updated_at
          whiteboardRoomUUID
        }
      }
      message
      status
    }
  }
`;

export const TEACHER_GET_VIRTUAL_CLASSROOM_TOKEN_BY_PERIOD = gql`
  mutation GenerateVirtualClassroomTokenByPeriod($input: GenerateTokenByPeriodInput!) {
    generateVirtualClassroomTokenByPeriod(input: $input) {
      data {
        token
        virtualClassroom {
          attendanceSessions {
            action
            entryTime
            exitTime
            id
            userId
            username
            virtualClassroomId
          }
          autoAttendanceEnabled
          chatroomUUID
          classLevel {
            classArmName
            className
          }
          classLevelId
          createdBy {
            fullName
            avatarUrl
          }
          createdById
          created_at
          description
          endTime
          forceAudioOn
          forceVideoOn
          isActive
          isRecurring
          name
          organizationId
          period {
            endTime
            id
            isFreePeriod
            startTime
            subjectId
          }
          periodId
          recordingMeta {
            recordingChannelName
            recordingResourceId
            recordingSavedFilePath
            recordingSessionId
            recordingUserIdCreated
            roomUUID
            virtualClassroomId
          }
          roomUUID
          startTime
          subject {
            code
            id
            subjectName
            description
            isEligibleForVirtualClassroom
          }
          subjectId
          updated_at
          whiteboardRoomUUID
        }
      }
      message
      status
    }
  }
`;
export const TEACHER_START_VIRTUAL_CLASSROOM = gql`
  mutation Teacher_startVirtualClassroom($roomUuid: String!) {
    teacher_startVirtualClassroom(roomUUID: $roomUuid) {
      message
      status
    }
  }
`;

export const TEACHER_RECORD_VIRTUAL_CLASSROOM = gql`
  mutation Teacher_recordVirtualClassroom($quality: String!, $roomUuid: String!) {
    teacher_recordVirtualClassroom(quality: $quality, roomUUID: $roomUuid) {
      message
      status
    }
  }
`;
export const TEACHER_END_RECORD_VIRTUAL_CLASSROOM = gql`
  mutation Teacher_stopRecordingVirtualClassroom($roomUuid: String!) {
    teacher_stopRecordingVirtualClassroom(roomUUID: $roomUuid) {
      message
      status
    }
  }
`;
