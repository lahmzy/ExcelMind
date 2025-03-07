"use client"

import ResendEmail from "@/components/admin/signup/ResendEmail";
import FormButton from "@/components/form/FormButton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React,{useEffect,useState} from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import useLocalStorage from "@/hooks/useLocalStorage";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import { RESEND_ORG_USER_VERIFICATION_OTP } from "@/hooks/graphql/mutations/students/auth/mutation";
import { VERIFY_ORG_USER_OTP } from "@/hooks/graphql/mutations/students/auth/mutation";
import { formatTime } from "@/lib/utils";

const FormSchema = z.object({
  otp: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

type FormType = z.infer<typeof FormSchema>;

const OtpForm = () => {
    const [timeLeft, setTimeLeft] = useState(120)
    const router = useRouter()
    const {getItem,setItem} = useLocalStorage()
    const {orgInfo} = useOrganizationInfo()
    const [email, setEmail] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      otp: "",
    },
    resolver: zodResolver(FormSchema),
  });

   useEffect(() => {

      setEmail(getItem("email"));
      if (timeLeft <= 0) return; // Stop countdown when time reaches 0
  
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
  
      return () => clearTimeout(timer);
    }, [timeLeft])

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
      router.push("/teacher/reset-password")
     
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    
    setItem("otp",val.otp)
    
    await verifyOTP({
      variables: {
        otpInput: {
          otpCode: val.otp,
          email: getItem("email"),
          role:"TEACHER"
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? "67a1fde0-41ac-4fe5-914a-841f5b7f3d20" : orgInfo?.id,
        },
      },
    });
     
  };

  const resendOTP = async () => {
    setTimeLeft(120)
    await resend({
      variables: {
        resendOtpInput: {
          email: getItem("email"),
          role:"TEACHER"
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? "67a1fde0-41ac-4fe5-914a-841f5b7f3d20" : orgInfo?.id,
        },
      },
    });
  };


  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Check your email</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">
          Please enter the six digit verification code we sent to {email}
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
           <p className="text-sm font-medium text-grey-500 text-left mt-2">Code expires in <span className="text-black">{formatTime(timeLeft)}</span></p>
          <div className=" my-2 flex items-center gap-2">
            <p onClick={resendOTP} className="text-xs lg:text-sm font-medium text-grey-500 ">Didn&apos;t receive code?</p>
            <span className="inline-block text-primary-blue-200 cursor-pointer font-bold" onClick={resendOTP}>Resend</span>
          </div>
          <div className="">
            <FormButton isLoading={loading||resendLoading} type="submit">Continue</FormButton>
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
