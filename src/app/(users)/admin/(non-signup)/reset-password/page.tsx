import PasswordResetForm from "@/components/admin/account-access/PasswordResetForm";
import Header from "@/components/admin/signup/Header";
import BackButton from "@/components/BackButton";
import React from "react";

const Page = () => {
  return (
    <div className="relative">
      <div className="md:absolute left-0 top-0 max-w-[427px] mx-auto mb-6">
        <BackButton />
      </div>
      <div className="max-w-[427px] lg:max-w-[546px] w-full mx-auto bg-white p-6 lg:p-8 rounded-[10px]">
        <Header />

        <div className="">
          <div className="mt-4 lg:mt-12 space-y-8">
            <h1 className="text-center text-2xl font-medium">Reset Password</h1>

            <PasswordResetForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
