import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { FC } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { UPDATE_PASSWORD } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import { RESET_PASSWORD_REQUEST } from "@/hooks/graphql/mutations/students/auth/mutation";
import useLocalStorage from "@/hooks/useLocalStorage";

const FormSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character"),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

interface CreatePasswordFormProps{
  resetPasswordForm?: boolean
}

const CreatePasswordForm:FC<CreatePasswordFormProps> = ({resetPasswordForm}) => {
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const router = useRouter()
  const {getItem} = useLocalStorage()

  const [resetStudentPassword, { loading:resetLoading }] = useMutation(RESET_PASSWORD_REQUEST, {
    onCompleted: (data) => {

      toast.success(data.updatePassword.message);
    
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [updateStudentPassword, { loading }] = useMutation(UPDATE_PASSWORD, {
    onCompleted: (data) => {

      toast.success(data.updatePassword.message);
    
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });


  const onSubmit = async (val:FormType) => {

    if(resetPasswordForm){
      await resetStudentPassword({
        variables: {
          updatePasswordInput: {
            password: val.newPassword,
            otp:getItem("otp"),
            role:"STUDENT",
            email:getItem("email")
          },
        },
  
      });
    } else {
      await updateStudentPassword({
        variables: {
          resetPasswordInput: {
            email: val.newPassword,
            role:"STUDENT"
          },
        },
  
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-4">
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">New Password</FormLabel>
              <CustomInput showLock {...field} type="password" placeholder="New Password" className="text-black placeholder:pl-6" />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmNewPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Confirm New Password</FormLabel>
              <CustomInput showLock {...field} type="password" placeholder="Confirm New Password" className="placeholder:pl-6 text-black" />
              <FormMessage />
            </FormItem>
          )}
        />
      <Link className="block" href="/student/sign-in"><Button className="text-background lg:h-[50px] px-4 w-full rounded-[5px] mt-3 bg-primary-blue-300">{(loading||resetLoading) ? "Loading" : "Continue"}</Button></Link>
      </form>
    </Form>
  );
};

export default CreatePasswordForm;
