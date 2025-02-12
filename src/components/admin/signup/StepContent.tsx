"use client";

import useAdminAuthStore from "@/store/admin-auth-store";
import ConfirmEmail from "./ConfirmEmail";
import PasswordForm from "./PasswordForm";
import SignUpForm from "./SignUpForm";

const StepContent = () => {
  const {
    data: { step },
  } = useAdminAuthStore();

  return (
    <>
      {step === 0 && <SignUpForm />}
      {step === 1 && <PasswordForm />}
      {step === 2 && <ConfirmEmail />}
    </>
  );
};

export default StepContent;
