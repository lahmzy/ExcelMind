"use client";

import useAdminAuthStore from "@/store/admin-auth-store";
import React from "react";
import ConfirmEmail from "./ConfirmEmail";
import PasswordForm from "./PasswordForm";
import SignUpForm from "./SignUpForm";

const StepContent = () => {
  const {
    data: { step },
  } = useAdminAuthStore();
  return (
    <div>
      {step === 0 && <SignUpForm />}
      {step === 1 && <PasswordForm />}
      {step === 2 && <ConfirmEmail />}
    </div>
  );
};

export default StepContent;
