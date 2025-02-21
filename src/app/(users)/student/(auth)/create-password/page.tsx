"use client"

import StudentAuthLogo from "@/components/student/auth/StudentAuthLogo";
import React from "react";
import CreatePasswordForm from "@/components/student/auth/CreatePasswordForm";

const CreatePasswordPage = () => {
  return (
    <div className="bg-background lg:py-8 lg:pr-12 pt-8 pb-16 px-8 rounded-[20px] lg:max-h-[600px] lg:max-w-[539px] w-full border border-grey-200 custom-shadow">
      <header className="flex flex-col items-center">
        <StudentAuthLogo />
        <div className="flex flex-col gap-2 item-center text-center mt-6">
          <h2 className="font-bold lg:text-2xl text-em-black text-[20px]">Create Password</h2>
          <p className="text-grey-500 font-normal lg:text-base text-sm">Create a password to secure your account</p>
        </div>
      </header>
      <CreatePasswordForm />
    </div>
  );
};

export default CreatePasswordPage;
