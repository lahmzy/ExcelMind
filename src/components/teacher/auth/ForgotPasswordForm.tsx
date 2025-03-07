"use client";

import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Link from "next/link";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import {z} from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { TEACHER_RESET_PASSWORD_REQUEST } from "@/hooks/graphql/mutations/teacher/auth/mutation";
import { useMutation } from "@apollo/client";

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
});

type FormType = z.infer<typeof FormSchema>;


const ForgotPasswordForm = () => {
   const { setItem } = useLocalStorage();
    const { orgInfo} = useOrganizationInfo();
    const form = useForm<FormType>({
      resolver: zodResolver(FormSchema),
      defaultValues: {
        email: "",
      },
    });
    const router = useRouter();
    

const [resetPasswordRequest, { loading }] = useMutation(TEACHER_RESET_PASSWORD_REQUEST, {
    onCompleted: (data) => {
      toast.success(data.  resetPasswordRequest.message);
      
      router.push("/teacher/verify-otp");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    setItem("email", val.email);
    console.log(val.email)
    await resetPasswordRequest({
      variables: {
        resetPasswordInput: {
          email: val.email,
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
        <h1 className="font-bold text-xl text-black mb-2">Reset password</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Enter your email address to reset your password.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-5 mb-9">
            <InputField control={form.control} name="email" label="Email Address" placeholder="Eg. example@gmail.com" />
          </div>
          <div className="">
            <FormButton isLoading={loading}>Continue</FormButton>
          </div>
        </form>
      </Form>
      <hr className="my-3 lg:my-6" />
      <div className="flex justify-between items-center gap-2 flex-wrap">
        <p className="text-center font-medium text-xs lg:text-base text-black">Remember your password?</p>
        <Link
          href="/teacher/sign-in"
          className="text-xs lg:text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-white border-[0.5px] border-[#094989]"
        >
          Go back to Sign in page
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
