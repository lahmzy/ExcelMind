import { gql } from "@apollo/client";

export const STUDENT_LOGIN = gql`
  mutation Login($loginInput: LoginInput!) {
    login(loginInput: $loginInput) {
      data {
        user {
          hasPasswordChanged
          firstName
          email
          domain
          country
          avatarUrl
          isAccountVerified
          lastName
          organizationId
          role
          schoolName
          state
          userId
          classLevelId
        }
        accessToken
        refreshToken
        lastLogin
      }
      message
      status
    }
  }
`;

export const STUDENT_CHANGE_PASSWORD = gql`
  mutation ChangePassword($changePasswordInput: ChangePasswordInput!) {
    changePassword(changePasswordInput: $changePasswordInput) {
      message
      status
    }
  }
`;

export const VERIFY_ORG_USER_OTP = gql`
  mutation VerifyOrgUserOtp($otpInput: OtpInput!) {
    verifyOrgUserOtp(otpInput: $otpInput) {
      message
      status
    }
  }
`;

export const RESEND_ORG_USER_VERIFICATION_OTP = gql`
 mutation ResendOrgUserVerificationOtp($resendOtpInput: OTPRequestInput!) {
  resendOrgUserVerificationOtp(resendOtpInput: $resendOtpInput) {
    message
    status
  }
}
`;

export const UPDATE_STUDENT_PASSWORD = gql`
  mutation UpdatePassword($updatePasswordInput: UpdatePasswordInput!) {
    updatePassword(updatePasswordInput: $updatePasswordInput) {
      message
      status
    }
  }
`;

export const MARK_ALL_AS_READ = gql`
  mutation Student_markAllAnnouncementsAsRead($announcementIds: [String!]) {
    student_markAllAnnouncementsAsRead(announcementIds: $announcementIds) {
      message
      status
    }
  }
`;
export const MARK_ONE_AS_READ = gql`
  mutation Student_markAnnouncementAsRead($announcementId: String!) {
    student_markAnnouncementAsRead(announcementId: $announcementId) {
      message
      status
    }
  }
`;

export const STUDENT_GET_CLASS_TOKEN = gql`
  mutation Student_joinVirtualClassroom($input: StudentJoinClassroomInput!) {
    student_joinVirtualClassroom(input: $input) {
      data {
        chatToken
        roomUUID
        signalToken
        token
        userId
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
            assessments {
              author {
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
              questions {
                correctAnswer
                hintText
                mediaType
                mediaUrl
                name
                options
                orderIndex
                points
                questionType
              }
              showAnswersImmediatelyAfterGrading
              showAnswersImmediatelyAfterSelection

              term {
                academicSession {
                  endDate
                  numberOfTerms
                  sessionYear
                  startDate
                }
                endDate
                isActive
                name
                startDate
                termPlacementPosition
              }
              type
            }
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
           
          }
          subjectId
          updated_at
          whiteboardRoomUUID
        }
        whiteboardToken
      }
      message
      status
    }
  }
`;
