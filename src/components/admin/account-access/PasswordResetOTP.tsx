"use client";

import React, { useEffect, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import InputField from "@/components/form/InputField";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RESET_PASSWORD_REQUEST, UPDATE_PASSWORD } from "@/hooks/graphql/mutations/admin/auth/mutations";

const FormSchema = z
  .object({
    otp: z.string().min(6, {
      message: "Your one-time password must be 6 characters.",
    }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

const PasswordResetOTP = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });
  const router = useRouter();
  const passwordField = form.watch("password");
  const [upadatePassword, { loading }] = useMutation(UPDATE_PASSWORD);
  const [resetPasswordRequest, { loading: isResetLoading }] = useMutation(RESET_PASSWORD_REQUEST);

  useEffect(() => {
    if (passwordField) {
      const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
      const isValid = regex.test(passwordField);
      setIsPasswordValid(isValid);
      console.log("Password valid:", isValid);
    }
  }, [passwordField]);

  async function onSubmit(val: FormType) {
    try {
      const response = await upadatePassword({
        variables: {
          updatePasswordInput: {
            email,
            otpCode: val.otp,
            password: val.password,
          },
        },
      });

      if (response.data?.updatePassword?.status === "success") {
        toast.success(response.data.updatePassword.message);
        router.push("/admin/reset-success");
      }

      router.push("/admin/forgot-password-otp");

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message);
      console.log(err);
    }
  }

  async function resendOTP() {
    try {
      const response = await resetPasswordRequest({
        variables: {
          resetPasswordInput: {
            email,
          },
        },
      });

      if (response.data?.resetPasswordRequest?.status === "success") {
        toast.success(response.data.resetPasswordRequest.message);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message);
      console.log(err);
    }
  }

  return (
    <div>
      <div className="bg-grey-100 rounded-[5px] py-2 px-4 flex justify-between items-center mb-4 lg:mb-6">
        <span className="text-xs lg:text-sm font-medium text-black">Wrong email</span>
        <Link href="/admin/forgot-password" className="py-0 h-auto text-primary-blue-200 text-xs lg:text-sm">
          Change
        </Link>
      </div>
      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-3 font-medium text-xs lg:text-base text-grey-500">Enter OTP</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field} className="w-full" placeholder="0">
                      <InputOTPGroup className="w-full justify-center gap-6">
                        {[...Array(6)].map((_, i) => (
                          <InputOTPSlot
                            key={i}
                            index={i}
                            className="w-[60px] h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <InputField control={form.control} type="password" name="password" label="Password" placeholder="*******" />

            <InputField
              control={form.control}
              type="password"
              name="confirmPassword"
              label="Confirm Password"
              placeholder="*********"
            />

            <div className="flex gap-3 bg-grey-100 rounded-[5px] px-4 py-3">
              <span>
                <ThumbsUp className={cn("size-[14px] lg:size-4 text-accent-orange-200", isPasswordValid && "text-green-800")} />
              </span>
              <span className="text-xs leading-[16.2px] lg:text-sm font-medium lg:leading-[18.9px] text-grey-500">
                Passwords should be at least 8 characters, one number and a special character
              </span>
            </div>

            <div className="">
              <Button type="submit" className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
                {loading ? "Loading..." : "Continue"}
              </Button>
            </div>
          </form>
        </Form>

        <div className="flex justify-start mt-6 mb-3 lg:mb-8">
          <Button onClick={resendOTP} variant="link" className="py-0 px-0 h-auto text-primary-blue-200 text-xs lg:text-sm">
            {isResetLoading ? "Resending..." : "Resend"}
          </Button>
        </div>

        <hr className="text-red-200 mb-3 lg:mb-6" />
        <div className="flex justify-between flex-col items-center gap-3 lg:flex-row">
          <p className="text-center font-medium text-sm lg:text-base text-black">Remember your password?</p>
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
