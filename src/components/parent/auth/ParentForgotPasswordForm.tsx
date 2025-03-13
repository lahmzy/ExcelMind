"use client"

import React from 'react'
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import { PARENT_RESET_PASSWORD_REQUEST } from '@/hooks/graphql/mutations/parent/auth/mutation';
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from '@/components/ui/button';

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
});

type FormType = z.infer<typeof FormSchema>;

const ParentForgotPasswordForm = () => {

     const { setItem } = useLocalStorage();
      const { orgInfo } = useOrganizationInfo();
      const form = useForm<FormType>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
          email: "",
        },
      });
      const router = useRouter();
    
      const [resetPasswordRequest, { loading }] = useMutation(PARENT_RESET_PASSWORD_REQUEST, {
        onCompleted: (data) => {
          toast.success(data.resetPasswordRequest.message);
    
          router.push("/parent/verify-otp");
        },
        onError: (error) => {
          toast.error(error.message);
        },
      });
    
      const onSubmit = async (val: FormType) => {
        setItem("email", val.email);
        console.log(val.email);
        await resetPasswordRequest({
          variables: {
            resetPasswordInput: {
              email: val.email,
              role: "PARENT",
            },
          },
          context: {
            headers: {
              "x-tenant-id": process.env.NODE_ENV === "development" ? "2b4a6fab-02bd-4414-8f05-0c5472fdfedc" : orgInfo?.id,
            },
          },
        });
      };
  return (
    <div className="">
    <div className="mb-6">
      <Button className='text-background h-[31px] rounded-[2px] px-[14px] bg-primary-teal-300'>Parents</Button>
      <h1 className="font-bold text-xl text-black mb-2 mt-4">Reset password</h1>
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
        href="/parent/sign-in"
        className="text-xs lg:text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-white border-[0.5px] border-[#094989]"
      >
        Go back to Sign in page
      </Link>
    </div>
  </div>
  )
}

export default ParentForgotPasswordForm
