"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";

const ForgotPasswordForm = () => {
  const form = useForm({});
  const router = useRouter();

  function onSubmit() {
    router.push("/admin/forgot-password-otp");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-4 lg:space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">
                  Email address
                </FormLabel>
                <CustomInput
                  {...field}
                  placeholder="Type in your email address"
                />
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="">
            <Button className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
              Continue
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default ForgotPasswordForm;
