"use client";

import ChangeSchoolPasswordForm from "@/components/admin/academic/settings/school-profile/ChangeSchoolPasswordForm";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import React from "react";

const ChangePassword = () => {
  return (
    <section className="max-w-[90%] mx-auto">
      <StepHeader name="Change Password" submitText="Save Password" formId="changeSchoolPassword" />
      <ChangeSchoolPasswordForm />
    </section>
  );
};

export default ChangePassword;
