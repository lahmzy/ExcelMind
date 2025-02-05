import ResendEmail from "@/components/admin/signup/ResendEmail";
import FormButton from "@/components/form/FormButton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  otp: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

type FormType = z.infer<typeof FormSchema>;

const OtpForm = () => {
  const form = useForm({
    defaultValues: {
      otp: "",
    },
    resolver: zodResolver(FormSchema),
  });

  function onSubmit(val: FormType) {
    console.log(val);
  }
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Check your email</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">
          Please enter the six digit verification code we sent to example@gmail.com
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="">
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">One-Time Password</FormLabel>
                <FormControl>
                  <InputOTP maxLength={6} {...field} className="w-full" placeholder="0">
                    <InputOTPGroup className="w-full justify-start lg:justify-between gap-1">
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
          <div className="mt-4 my-6 flex gap-2">
            <p className="text-xs lg:text-sm font-medium text-grey-500 ">Didn&apos;t receive code?</p>
            <ResendEmail />
          </div>
          <div className="">
            <FormButton type="submit">Continue</FormButton>
          </div>
        </form>
      </Form>
      <hr className="my-3 lg:my-6" />
      <div className="flex justify-between items-center gap-2 flex-wrap">
        <p className="text-center font-medium text-xs lg:text-base text-black">Inputted a wrong email?</p>
        <Link
          href="/teacher/forgot-password"
          className="text-xs lg:text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-white border-[0.5px] border-[#094989]"
        >
          Change Email Address
        </Link>
      </div>
    </div>
  );
};

export default OtpForm;
