export type SchoolFeeFormData = {
  fields: { name: string; fees: FeeField[] }[];
};

export type FeeField = {
  name: string;
  amount: number;
  dueDate: string;
  duration: string;
  category: string;
  classLevelIds: string[];
  description?: string;
  allowInstallmentPayment: boolean;
  disableFeesAfterPaymentPeriod: boolean;
};
