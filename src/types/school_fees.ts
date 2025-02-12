export type SchoolFeeFormData = {
  fields: { name: string; fees: FeeField[] }[];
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
