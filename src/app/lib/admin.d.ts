type CreateStudent = {
  fullName: string;
  email: string;
  parentPhone: string;
  parentEmail: string;
  parentFullName: string;
  classLevelId: string;
  admissionNumber: string;
};

type CreateTeacher = {
  assignedClasses: { classId: string; subjectIds: string[] }[];
  classTeacherFor: string[];
  email: string;
  fullName: string;
  canEnroll: string;
};

type FileInfo = {
  name: string;
  size: number;
  type: string;
};

type Admin = {
  avatarUrl: string;
  country: string;
  email: string;
  firstName: string | null;
  isAccountVerified: boolean;
  lastName: string | null;
  organizationId: string;
  role: string;
  schoolName: string;
  state: string;
  userId: string;
  __typename: string;
};
