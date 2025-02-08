type CreateStudent = {
  fullName: string;
  email: string;
  parentContact: string;
  classLevelId: string;
  admissionNumber: string;
};
type CreateTeacher = {
  fullName: string;
  email: string;
  subjects: { subject: string; class: string }[];
  classTeacher: string;
  canEnroll?: boolean;
};

type FileInfo = {
  name: string;
  size: number;
  type: string;
};


