"use client";

import React from "react";
import SignUpForm from "./SignUpForm";
import useAdminAuthStore from "@/store/admin-auth-store";
import PasswordForm from "./PasswordForm";
import ConfirmEmail from "./ConfirmEmail";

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
