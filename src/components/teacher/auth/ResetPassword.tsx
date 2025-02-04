"use client";

import React, { useState } from "react";
import OtpForm from "./OtpForm";
import ResetPasswordForm from "./ResetPasswordForm";

const ResetPassword = () => {
  const [otpConfirmed] = useState(false);
  return <div>{otpConfirmed ? <ResetPasswordForm /> : <OtpForm />}</div>;
};

export default ResetPassword;
