"use client";

import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";

const ForgotPasswordForm = () => {
  const form = useForm();
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Reset password</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Enter your email address to reset your password.</p>
      </div>
      <Form {...form}>
        <form>
          <div className="space-y-5 mb-9">
            <InputField control={form.control} name="" label="Email Address" placeholder="Eg. example@gmail.com" />
          </div>
          <div className="">
            <FormButton>Continue</FormButton>
          </div>
        </form>
      </Form>
      <hr className="my-3 lg:my-6" />
      <div className="flex justify-between items-center gap-2 flex-wrap">
        <p className="text-center font-medium text-xs lg:text-base text-black">Remember your password?</p>
        <Link
          href="/teacher/sign-in"
          className="text-xs lg:text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-white border-[0.5px] border-[#094989]"
        >
          Go back to Sign in page
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
