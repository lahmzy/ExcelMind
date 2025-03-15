"use client";

import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { RESET_PASSWORD_REQUEST, UPDATE_PASSWORD } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { ThumbsUp } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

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
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { orgInfo } = useOrganizationInfo();
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });
  const passwordField = form.watch("password");

  const [updatePassword, { loading }] = useMutation(UPDATE_PASSWORD, {
    onCompleted: (data) => {
      toast.success(data.updatePassword.message);
      router.push("/admin/reset-success");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [resetPasswordRequest, { loading: isResetLoading }] = useMutation(RESET_PASSWORD_REQUEST, {
    onCompleted: (data) => {
      toast.success(data.resetPasswordRequest.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  useEffect(() => {
    if (passwordField) {
      const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
      const isValid = regex.test(passwordField);
      setIsPasswordValid(isValid);
    }
  }, [passwordField]);

  const onSubmit = async (val: FormType) => {
    await updatePassword({
      variables: {
        updatePasswordInput: {
          email,
          otpCode: val.otp,
          password: val.password,
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
        },
      },
    });
  };

  const resendOTP = async () => {
    await resetPasswordRequest({
      variables: {
        resetPasswordInput: { email },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
        },
      },
    });
  };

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
