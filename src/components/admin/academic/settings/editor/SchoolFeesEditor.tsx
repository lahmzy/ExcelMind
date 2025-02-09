"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import SchoolFeesForm from "@/components/admin/setup-forms/SchoolFeesForm";
import { CREATE_SCHOOL_FEES_SETUP } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { SchoolFeeFormData } from "@/types/school_fees";
import { useMutation } from "@apollo/client";
import React from "react";
import { toast } from "sonner";

const SchoolFeesEditor = () => {
  const [createSchoolFees, { loading }] = useMutation(CREATE_SCHOOL_FEES_SETUP, {
    onCompleted: (data) => {
      if (data?.createSchoolFees.status === "success") {
        toast.success(data.createSchoolFees.message || "School fees setup created successfully");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create school fees setup");
    },
  });

  const handleSubmit = async (formData: SchoolFeeFormData) => {
    console.log("Form Data:", formData);
  };

  return (
    <div>
      <div className="w-full space-y-16">
        <StepHeader
          name="Manage Fees"
          formId="schoolFeesForm"
          submitText="Save changes"
          customLink="/admin/academic/settings?tab=fees"
          loading={loading}
        />

        <section className="bg-[#DBE5F0] p-7 rounded-lg shadow-sm space-y-6 max-w-6xl mx-auto">
          <h1 className="text-lg font-medium">Assessment Structure</h1>
          <SchoolFeesForm onSubmit={handleSubmit} />
        </section>
      </div>
    </div>
  );
};

export default SchoolFeesEditor;
