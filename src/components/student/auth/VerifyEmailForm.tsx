import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { RESEND_ORG_USER_VERIFICATION_OTP, VERIFY_ORG_USER_OTP } from "@/hooks/graphql/mutations/students/auth/mutation";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { formatTime } from "@/lib/utils";
import useChangePassword from "@/store/change-school-password-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Router } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  otp: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});
type FormType = z.infer<typeof FormSchema>;

const VerifyEmailForm = () => {
  const [timeLeft, setTimeLeft] = useState(120);
  const router = useRouter();
  const { getItem, setItem } = useLocalStorage();
  const { orgInfo } = useOrganizationInfo();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    if (timeLeft <= 0) return; // Stop countdown when time reaches 0

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const [resend, { loading: resendLoading }] = useMutation(RESEND_ORG_USER_VERIFICATION_OTP, {
    onCompleted: (data) => {
      toast.success(data?.resendOrgOwnerVerificationOtp?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [verifyOTP, { loading }] = useMutation(VERIFY_ORG_USER_OTP, {
    onCompleted: (data) => {
      toast.success(data.verifyOrgUserOtp.message);
      // window.location.href = `${data.verifyOrgUserOtp.data.domainUrl}`;
      router.push("/student/reset-password");
      console.log(5);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    setItem("otp", val.otp);

    await verifyOTP({
      variables: {
        otpInput: {
          otpCode: val.otp,
          email: getItem("email"),
          role: "STUDENT",
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? "08f3c6b5-1831-4949-890f-06c263eb8645" : orgInfo?.id,
        },
      },
    });
  };

  const resendOTP = async () => {
    setTimeLeft(120);
    await resend({
      variables: {
        resendOtpInput: {
          email: getItem("email"),
          role: "STUDENT",
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? "08f3c6b5-1831-4949-890f-06c263eb8645" : orgInfo?.id,
        },
      },
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex flex-col gap-6 pt-6">
        <main className="flex flex-col gap-9">
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <InputOTP maxLength={6} {...field} className="w-full" placeholder="0">
                    <InputOTPGroup className="w-full justify-center gap-6">
                      {[...Array(6)].map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className="lg:w-[60px] lg:h-[54px] w-11 h-[39.41] px-[17.5px] lg:px-6 py-[14px] lg:py-4 rounded border text-grey-400 placeholder:text-grey-400"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <p className="text-sm font-medium text-grey-500 text-center">
            Code expires in <span className="text-black">{formatTime(timeLeft)}</span>
          </p>
          <Button className="text-background lg:h-[50px] px-4 rounded-[5px] mt-3 bg-primary-blue-300">
            {loading ? "Loading" : "Continue"}
          </Button>
          <div className="text-sm font-medium text-grey-500 flex items-center gap-1">
            <p>Didnt recieve code ?</p>
            <span className="inline-block text-primary-blue-200 cursor-pointer font-bold" onClick={resendOTP}>
              Resend
            </span>
          </div>
        </main>
        <footer className="flex flex-col">
          <div className="flex flex-col gap-2 items-center justify-between lg:flex-row lg:gap-6 border-t border-t-gret-200 pt-6">
            <p className="text-foreground font-medium text-lg ">Inputted a wrong Email ?</p>
            <Button
              onClick={() => router.back()}
              className="bg-background hover:text-background font-medium lg:text-sm text-primary-blue-300 px-4 h-[39px] border border-grey-200"
            >
              Change Email
            </Button>
          </div>
        </footer>
      </form>
    </Form>
  );
};

export default VerifyEmailForm;
