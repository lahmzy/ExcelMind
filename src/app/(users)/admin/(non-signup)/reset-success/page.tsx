import Header from "@/components/admin/signup/Header";
import BackButton from "@/components/BackButton";
import { Button } from "@/components/ui/button";
import React from "react";

const Page = () => {
  return (
    <div className="relative">
      <div className="lg:absolute left-0 top-0 max-w-[327px] mx-auto mb-6">
        <BackButton />
      </div>
      <div className="max-w-[327px] lg:max-w-[546px]  w-full mx-auto bg-white p-6 lg:py-20 lg:px-8 rounded-[10px]">
        <Header />

        <div className="">
          <div className="mt-4 lg:mt-12 space-y-5 text-center">
            <h1 className=" text-xl text-[#302F37] font-semibold">
              Password reset successfully
            </h1>

            <p className="text-[#566676] font-medium">
              Use the new password when signing in this time
            </p>

            <Button className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
              Take me to sign in page
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
