import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { RESEND_ORG_OWNER_VERIFICATION_OTP } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { formatTime } from "@/lib/utils";
import useChangePassword from "@/store/change-school-password-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleOff, CircleX } from "lucide-react";
import React, { FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import ChangeSchoolPasswordSubmitButton from "./ChangeSchoolPasswordSubmitButton";
import PopOverHeader from "./PopOverHeader";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";

const FormSchema = z.object({
  otp: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

type FormType = z.infer<typeof FormSchema>;
interface VerifyEmailProps {
  onContinue: () => void;
  onPrev: () => void;
  onEmailSuccess: () => void;
}

const VerifyEmail: FC<VerifyEmailProps> = ({ onContinue, onPrev, onEmailSuccess }) => {
  const [timeLeft, setTimeLeft] = useState(120);
  const { setEmailChange, emailChange } = useChangePassword();
  const [newCodeSent, setNewCodeSent] = useState(false);
  const { getItem, setItem } = useLocalStorage();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });
  const { orgInfo } = useOrganizationInfo();

  useEffect(() => {
    if (timeLeft <= 0) return; // Stop countdown when time reaches 0

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const [resend, { loading: resendLoading }] = useMutation(RESEND_ORG_OWNER_VERIFICATION_OTP, {
    onCompleted: (data) => {
      toast.success(data?.resendOrgOwnerVerificationOtp?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    if (emailChange) {
      onEmailSuccess();
    } else {
      setItem("otp", val.otp);
      onContinue();
    }
  };

  const resendOTP = async () => {
    setTimeLeft(120);
    setNewCodeSent(true);

    await resend({
      variables: {
        resendOtpInput: {
          email: getItem("email"),
          role: "OWNER",
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
        },
      },
    });
  };

  const handleClick = () => {
    setEmailChange(true);
    onPrev();
  };

  return (
    <div className="bg-background px-6 pt-10 pb-8 rounded-lg">
      <PopOverHeader title="Verify Email" />
      <div className="px-4 py-3 bg-gray-100 my-8 flex items-center gap-2 rounded-md  justify-between">
        <span className="inline-block text-sm font-medium">Wrong email?</span>
        <span onClick={handleClick} className="inline-block text-sm font-medium text-primary-blue-200 cursor-pointer">
          Change
        </span>
      </div>
      {newCodeSent && (
        <div className="flex mx-auto text-center my-6  max-w-[400px] gap-6 bg-[#E4F4E3] rounded-md items-center px-4 py-3 text-black font-medium whitespace-nowrap">
          <p className="">A new verification code was sent to your email</p>
          <CircleX onClick={() => setNewCodeSent(false)} size={20} fontSize={40} />
        </div>
      )}
      <p className="text-center">
        Enter the 6-digit verification code sent to <span>{getItem("email")}</span>
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex flex-col gap-6 pt-6">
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
          <div className="text-center self-center font-medium text-sm text-gray-500">
            {" "}
            {timeLeft === 0 ? (
              <p className="flex text-center items-center gap-2">
                <CircleOff size={14} className="text-[#DB4A35]" /> Code expired
                <span onClick={resendOTP} className="inline-block cursor-pointer text-primary-blue-200">
                  Resend Code
                </span>
              </p>
            ) : (
              <p>
                Code expires in: <span className="inline-block text-forground text-black">{formatTime(timeLeft)}</span>
              </p>
            )}
          </div>
          <footer className="flex justify-between items-center">
            <div className="text-sm font-medium flex items-center gap-1">
              <p>Didnt recieve code ?</p>
              <span onClick={resendOTP} className="inline-block text-primary-blue-200 cursor-pointer">
                Resend
              </span>
            </div>
            <ChangeSchoolPasswordSubmitButton isSubmitting={resendLoading} submitText="Verify Email" />
          </footer>
        </form>
      </Form>
    </div>
  );
};

export default VerifyEmail;
