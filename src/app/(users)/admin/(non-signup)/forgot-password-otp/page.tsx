import PasswordResetOTP from "@/components/admin/account-access/PasswordResetOTP";
import Header from "@/components/admin/signup/Header";
import BackButton from "@/components/BackButton";
import React from "react";
import { Suspense } from "react";

const Page = () => {
  return (
    <Suspense>
      <div className="relative">
        <div className="md:absolute left-0 top-0 max-w-[427px] mx-auto mb-6">
          <BackButton />
        </div>
        <div className="max-w-[427px] lg:max-w-[546px] w-full mx-auto bg-white p-6 lg:p-8 rounded-[10px]">
          <Header />
          <div className="">
            <div className="mt-8 lg:mt-12">
              <PasswordResetOTP />
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default Page;
