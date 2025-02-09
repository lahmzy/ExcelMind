export type SchoolFeeFormData = {
  juniorSecondary: FeeField[];
  secondarySchool: FeeField[];
};

export type FeeField = {
  applicableClasses: string;
  feeName: string;
  amount: string;
  dueDate: string;
  duration: string;
  category: string;
  description?: string;
  allowInstallment: boolean;
  disableAfterDueDate: boolean;
};
