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
  fullName: string;
  email: string;
  subjects: string[];
  assignedClasses: string[];
  classTeacherFor: string;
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
