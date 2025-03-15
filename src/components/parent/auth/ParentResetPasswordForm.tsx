"use client"
import React from 'react'
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import {PARENT_CHANGE_PASSWORD,PARENT_UPDATE_PASSWORD } from "@/hooks/graphql/mutations/parent/auth/mutation";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from '@/components/ui/button';

const FormSchema = z
  .object({
    password: z.string(),
    confirmPassword: z.string(),
  })
  .refine((val) => val.password === val.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

interface ResetPasswordFormProp {
  forgotten?: boolean;
}


const ParentResetPasswordForm:FC<ResetPasswordFormProp> = ({forgotten}) => {

   const router = useRouter();
    const { getItem } = useLocalStorage();
    const { orgInfo } = useOrganizationInfo();
    const form = useForm<FormType>({
      defaultValues: {
        password: "",
        confirmPassword: "",
      },
      resolver: zodResolver(FormSchema),
    });
  
    const [updateParentPassword, { loading:resetLoading }] = useMutation(PARENT_UPDATE_PASSWORD, {
        onCompleted: (data) => {
    
          
          toast.success(data.updatePassword.message);
          router.replace("/parent/sign-in")
        
        },
        onError: (error) => {
          toast.error(error.message);
        },
      });
  
  
    const [changePassword, { loading }] = useMutation(PARENT_CHANGE_PASSWORD, {
      onCompleted: (data) => {
        toast.success(data.changePassword.message);
        router.replace("/parent/sign-in")
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  
    const onSubmit = async (val:FormType) => {
  
      if(forgotten){
        await updateParentPassword({
          variables: {
            updatePasswordInput: {
              password: val.password,
              otpCode: getItem("otp"),
              role: "PARENT",
              email: getItem("email"),
            },
          },
          context: {
            headers: {
              "x-tenant-id": process.env.NODE_ENV === "development" ? "2b4a6fab-02bd-4414-8f05-0c5472fdfedc" : orgInfo?.id,
            },
          },
        });
      } else {
        await changePassword({
          variables: {
            changePasswordInput: {
              password: val,
            },
          },
        });
      }
    };
  return (
     <div className="">
       <div className="mb-6">
         <Button className='text-background h-[31px] rounded-[2px] px-[14px] bg-primary-teal-300'>Parents</Button>
         <h1 className="font-bold text-xl text-black mb-2 mt-4">Change your password</h1>
         <p className="text-grey-500 text-sm leading-[18.9px]">Make it strong and remember to keep it safe.</p>
       </div>
       <Form {...form}>
         <form onSubmit={form.handleSubmit(onSubmit)}>
           <div className="space-y-5 mb-9">
             <InputField control={form.control} name="password" label="Password" placeholder="********" type="password" />
             <InputField
               control={form.control}
               type="password"
               name="confirmPassword"
               label="Confirm Password"
               placeholder="*********"
             />
           </div>
           <div className="">
             <FormButton isLoading={loading || resetLoading}>Continue</FormButton>
           </div>
         </form>
       </Form>
     </div>
   );
}

export default ParentResetPasswordForm
