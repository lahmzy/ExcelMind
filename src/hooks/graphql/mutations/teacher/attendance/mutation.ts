import { gql } from "@apollo/client";

export const TEACHER_CREATE_ATTENDANCE = gql `mutation Teacher_createStudentAttendance($createStudentAttendanceInput: CreateStudentAttendanceInput!) {
  teacher_createStudentAttendance(createStudentAttendanceInput: $createStudentAttendanceInput) {
    message
    status
  }
}`;