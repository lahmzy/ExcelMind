"use client";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { RESEND_ORG_OWNER_VERIFICATION_OTP, VERIFY_ORG_OWNER_OTP } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import useAdminAuthStore from "@/store/admin-auth-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  otp: z.string().min(6, { message: "Your one-time password must be 6 characters." }),
});

const VerifyOTPForm = () => {
  const { data, resetUser, updateStep } = useAdminAuthStore();
  const router = useRouter();
  const { orgInfo } = useOrganizationInfo();

  const [resend, { loading: resendLoading }] = useMutation(RESEND_ORG_OWNER_VERIFICATION_OTP, {
    onCompleted: (data) => {
      toast.success(data?.resendOrgOwnerVerificationOtp?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [verifyOTP, { loading }] = useMutation(VERIFY_ORG_OWNER_OTP, {
    onCompleted: (data) => {
      toast.success(data.verifyOrgOwnerOtp.message);
      resetUser();
      updateStep(0);
      window.location.href = `${data.verifyOrgOwnerOtp.data.domainUrl}`;
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { otp: "" },
  });

  const handleResendOtp = async () => {
    await resend({
      variables: {
        resendOtpInput: {
          email: data.user?.email,
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
        },
      },
    });
  };

  const onSubmit = async (val: z.infer<typeof FormSchema>) => {
    await verifyOTP({
      variables: {
        otpInput: {
          otpCode: val.otp,
          email: data.user?.email,
        },
      },
    });
  };

  return (
    <div>
      <p className="text-base lg:text-lg text-black text-center mb-4 lg:mb-6">
        Enter the 6-digit verification code sent to
        <span className="font-bold ml-1">{data.user?.email}</span>
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">One-Time Password</FormLabel>
                <FormControl>
                  <InputOTP maxLength={6} {...field} className="w-full" placeholder="0">
                    <InputOTPGroup className="w-full justify-center gap-2">
                      {[...Array(6)].map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className="lg:w-[60px] lg:h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-black placeholder:text-grey-400"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium"
            // disabled={loading || isExpired}
          >
            {/* {loading ? "Verifying..." : isExpired ? "Code Expired" : "Continue"} */}
            {loading ? "Verifying..." : "Continue"}
          </Button>
        </form>
      </Form>

      <div className="mt-4 my-6 flex gap-2">
        <p className="text-xs lg:text-sm font-medium text-grey-500">Didn&apos;t receive code?</p>
        <Button
          onClick={handleResendOtp}
          variant="link"
          className="py-0 px-0 h-auto text-primary-blue-200 text-xs lg:text-sm"
          disabled={resendLoading}
        >
          {resendLoading ? "Resending..." : "Resend"}
        </Button>
      </div>
    </div>
  );
};

export default VerifyOTPForm;
