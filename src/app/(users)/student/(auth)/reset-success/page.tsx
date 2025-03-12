import StudentAuthLogo from "@/components/student/auth/StudentAuthLogo";
import { Button } from "@/components/ui/button";
import { TickCircle } from "iconsax-react";
import Link from "next/link";
import React from "react";

const ResetSuccessfull = () => {
  return (
    <div className="px-12 rounded-[20px] py-8 flex flex-col items-center gap-7 bg-background border border-grey-200 custom-shadow">
      <StudentAuthLogo />
      <main className="flex flex-col gap-7 items-center">
        <TickCircle size="48" color="#4BB543" />
        <div className="flex flex-col gap-2 items-center text-center">
          <h4 className="text-em-black font-bold text-[20px] lg:text-2xl">Password Reset Successful</h4>
          <p className="text-grey-500 font-normal sm:w-full text-sm lg:text-lg w-[216px]">
            Use the new password when signing in this time
          </p>
        </div>
      </main>
      <Link className="block w-full" href="/student/sign-in">
        <Button className="h-[50px] text-background w-full bg-primary-blue-300">Go to Sign in Page</Button>
      </Link>
    </div>
  );
};

export default ResetSuccessfull;
