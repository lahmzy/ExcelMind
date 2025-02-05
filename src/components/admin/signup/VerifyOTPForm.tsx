"use client";

import React, { useCallback } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import useAdminAuthStore from "@/store/admin-auth-store";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import { RESEND_ORG_OWNER_VERIFICATION_OTP, VERIFY_ORG_OWNER_OTP } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useRouter } from "next/navigation";

const FormSchema = z.object({
  otp: z.string().min(6, { message: "Your one-time password must be 6 characters." }),
});

const OTP_DURATION = 600;

const VerifyOTPForm = () => {
  const { data } = useAdminAuthStore();
  // const [timeLeft, setTimeLeft] = useState<number>(OTP_DURATION);
  const [resend, { loading: resendLoading }] = useMutation(RESEND_ORG_OWNER_VERIFICATION_OTP);
  const [verifyOTP, { loading }] = useMutation(VERIFY_ORG_OWNER_OTP);

  const router = useRouter();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { otp: "" },
  });

  // const formatTimeRemaining = useCallback((seconds: number): string => {
  //   if (seconds <= 0) return "Expired";
  //   const minutes = Math.floor(seconds / 60);
  //   const remainingSeconds = seconds % 60;
  //   return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  // }, []);

  const handleResendOtp = useCallback(async () => {
    try {
      const response = await resend({
        variables: {
          resendOtpInput: {
            email: data.user?.email,
          },
        },
      });

      if (response?.data?.resendOrgOwnerVerificationOtp?.status === "success") {
        localStorage.setItem("otpEndTime", (Date.now() + OTP_DURATION * 1000).toString());
        toast.success(response?.data?.resendOrgOwnerVerificationOtp?.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to resend OTP. Please try again.");
    }
  }, [data.user?.email, resend]);

  const onSubmit = useCallback(
    async (val: z.infer<typeof FormSchema>) => {
      try {
        const response = await verifyOTP({
          variables: {
            otpInput: {
              otpCode: val.otp,
              email: data.user?.email,
            },
          },
        });

        toast.success(response?.data?.verifyOtp?.message);
        localStorage.setItem("otpEndTime", (Date.now() + OTP_DURATION * 1000).toString());
        // setTimeLeft(OTP_DURATION);
        router.push("/admin/signup/login");
      } catch (error) {
        console.log(error);
        toast.error("Invalid OTP. Please try again.");
      }
    },

    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data.user?.email, verifyOTP]
  );

  // useEffect(() => {
  //   const storedEndTime = localStorage.getItem("otpEndTime");
  //   if (storedEndTime) {
  //     const remainingTime = Math.floor((parseInt(storedEndTime) - Date.now()) / 1000);
  //     // setTimeLeft(remainingTime > 0 ? remainingTime : 0);
  //   }

  //   const timer = setInterval(() => {
  //     setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
  //   }, 1000);

  //   return () => clearInterval(timer);
  // }, []);

  // const isExpired = timeLeft <= 0;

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
                          className="lg:w-[60px] lg:h-[54px] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <div className="mt-4 my-2 text-center">
            <p className="text-xs lg:text-sm font-medium text-grey-500">
              Code expires in{" "}
              <span className={`${timeLeft <= 60 ? "text-red-500" : "text-[#000]"} font-bold`}>
                {formatTimeRemaining(timeLeft)}
              </span>
            </p>
          </div> */}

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
