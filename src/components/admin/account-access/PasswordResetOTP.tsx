"use client";

import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import ResendEmail from "../signup/ResendEmail";

const FormSchema = z.object({
  otp: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

const PasswordResetOTP = () => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });
  const router = useRouter();

  function onSubmit(data: z.infer<typeof FormSchema>) {
    console.log(data);
    router.push("/admin/reset-password");
  }

  return (
    <div>
      <div className="bg-grey-100 rounded-[5px] py-2 px-4 flex justify-between items-center mb-4 lg:mb-6">
        <span className="text-xs lg:text-sm font-medium text-black">
          Wrong email
        </span>
        <Link
          href="/admin/forgot-password"
          className="py-0 h-auto text-primary-blue-200 text-xs lg:text-sm"
        >
          Change
        </Link>
      </div>
      <div className="mb-4 lg:mb-6">
        <p className="text-base font-normal lg:text-lg leading-[21.6px] lg:leading-[24.3px] text-black text-center">
          Enter the 6-digit verification code sent to
          <span className="font-bold ml-1">Heyteacher@edulyn.com</span>
        </p>
      </div>
      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">One-Time Password</FormLabel>
                  <FormControl>
                    <InputOTP
                      maxLength={6}
                      {...field}
                      className="w-full"
                      placeholder="0"
                    >
                      <InputOTPGroup className="w-full justify-center gap-1">
                        <InputOTPSlot
                          index={0}
                          className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                        <InputOTPSlot
                          index={1}
                          className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                        <InputOTPSlot
                          index={2}
                          className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                        <InputOTPSlot
                          index={3}
                          className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                        <InputOTPSlot
                          index={4}
                          className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                        <InputOTPSlot
                          index={5}
                          className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="mt-4 my-6">
              <p className="text-xs lg:text-sm font-medium text-center text-grey-500 ">
                Code expires in <span className="text-[#000]"></span>
              </p>
              {/* <ResendEmail userType={USERTYPE.IMMIGRANT} /> */}
            </div>
            <div className="">
              <Button
                type="submit"
                className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium"
              >
                Continue
              </Button>
            </div>
          </form>
        </Form>
        <div className="flex justify-start mt-6 mb-3 lg:mb-8">
          <ResendEmail />
        </div>

        <hr className="text-red-200 mb-3 lg:mb-6" />
        <div className="flex justify-between flex-col items-center gap-3 lg:flex-row">
          <p className="text-center font-medium text-sm lg:text-base text-black">
            Remember your password?
          </p>
          <Link
            href="/admin/login"
            className="text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-white border-[0.5px] border-[#094989]"
          >
            Go back to Sign in page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PasswordResetOTP;
