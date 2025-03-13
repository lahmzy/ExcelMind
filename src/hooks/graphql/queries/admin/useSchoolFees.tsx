import { gql } from "@apollo/client";

interface academicSession {
  endDate: string;
  id: string;
  numberOfTerms: number;
  sessionYear: string;
  startDate: string;
}

interface ApplicableClass {
  className: string;
  id: string;
  classArms: { id: string; name: string }[];
}

interface FeesResponseData {
  schoolFees: {
    academicSession: academicSession;
    allowInstallmentPayment: boolean;
    amount: number;
    applicableClasses: ApplicableClass[];
    category: string;
    description: string;
    disableFeesAfterPaymentPeriod: boolean;
    dueDate: string;
    duration: string;
    educationLevel: string;
    id: string;
    name: string;
  }[];
}

interface FeesResponse {
  data: FeesResponseData;
  message: string;
  status: string;
}

interface GetFeesResponse {
  admin_getSchoolFeesSetup: FeesResponse;
}

export const GET_SCHOOL_FEES = gql`
  query Admin_getSchoolFeesSetup {
    admin_getSchoolFeesSetup {
      data {
        schoolFees {
          academicSession {
            endDate
            id
            numberOfTerms
            sessionYear
            startDate
          }
          allowInstallmentPayment
          amount
          applicableClasses {
            classArms {
              id
              name
            }
            className
            id
          }
          category
          description
          disableFeesAfterPaymentPeriod
          dueDate
          duration
          educationLevel
          id
          name
        }
      }
      message
      status
    }
  }
`;
