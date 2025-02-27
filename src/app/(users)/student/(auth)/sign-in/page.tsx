import StudentAuthLogo from "@/components/student/auth/StudentAuthLogo";
import StudentSignInForm from "@/components/student/auth/StudentSignInForm";
import { Button } from "@/components/ui/button";
import React from "react";

const SignInPage = () => {
  return (
    <div className="bg-background lg:py-8 lg:pr-12 pt-8 pb-16 px-8 rounded-[20px] lg:max-h-[600px] lg:max-w-[539px] w-full border border-grey-200 shadow-sm">
      <header className="flex flex-col items-center">
        <Button className="text-grey-50 hidden lg:inline-flex font-semibold text-xs text-background px-[14px] bg-[#EB6449] rounded-[2px] h-7 mb-4">
          For Student
        </Button>
        <StudentAuthLogo />
        <div className="flex flex-col gap-2 item-center text-center mt-6">
          <h2 className="font-bold lg:text-2xl text-em-black text-[20px]">Sign In</h2>
          <p className="text-grey-500 font-normal lg:text-base text-sm">Use your email address and the new password created </p>
        </div>
      </header>
      <StudentSignInForm />
    </div>
  );
};

export default SignInPage;
