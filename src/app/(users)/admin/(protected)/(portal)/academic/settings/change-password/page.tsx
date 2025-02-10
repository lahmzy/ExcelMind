"use client"

import React from "react";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import ChangeSchoolPasswordForm from "@/components/admin/academic/settings/ChangeSchoolPasswordForm";

const ChangePassword = () => {
  return (
    <section className="max-w-[90%] mx-auto">
      <StepHeader name="Change Password" submitText="Save Password" formId="changeSchoolPassword" />
      <ChangeSchoolPasswordForm />
    </section>
  )
};

export default ChangePassword;
