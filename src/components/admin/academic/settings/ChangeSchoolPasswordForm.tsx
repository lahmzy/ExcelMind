import React from 'react'
import { useCurrentUser } from '@/hooks/graphql/queries/useCurrenUser'
import SchoolProfileHeader from './SchoolProfileHeader'
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from 'react-hook-form';
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import Link from "next/link"

const FormSchema = z
  .object({
    currentPassword:z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;


const ChangeSchoolPasswordForm = () => {

  const { user, isLoading } = useCurrentUser()

  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      currentPassword: "", 
      newPassword: "",
      confirmPassword: "",
    },
  });


  const onSubmit = async (val: FormType) => {
    // await createOrganization({
    //   variables: {
    //     createOrganizationInput: {
    //       email: user?.email,
    //       schoolName: user?.schoolName,
    //       country: user?.country,
    //       state: user?.state,
    //       password: val.password,
    //     },
    //   },
    // });

    console.log(val)
  };

  return (
    <Form  {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} id='changeSchoolPassword' className='lg:max-w-[700px] w-full mx-auto bg-background rounded-lg mt-6 '>
        <header>
          <SchoolProfileHeader user={user||null} />
        </header>
         <main className='px-8 pb-8 flex flex-col gap-4'>
         <FormField
            control={form.control}
            name="currentPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Current Password</FormLabel>
                <CustomInput {...field} type="password" placeholder="*******" className="text-black" />
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">New Password</FormLabel>
                <CustomInput {...field} type="password" placeholder="*******" className="text-black" />
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Confirm Password</FormLabel>
                <CustomInput {...field} type="password" placeholder="*******" className="text-black" />
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex">
                <Link href="/teacher/forgot-password" className="text-primary-blue-200 text-sm font-bold text-right">
                  Forgot Password?
                </Link>
              </div>
         </main>
        </form>
    </Form>
  )
}

export default ChangeSchoolPasswordForm