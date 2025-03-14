"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RESET_PASSWORD_REQUEST } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
});

type FormType = z.infer<typeof FormSchema>;

const StudentForgotPasswordForm = () => {
  const { setItem } = useLocalStorage();
  const { orgInfo } = useOrganizationInfo();
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
    },
  });
  const router = useRouter();

  const [resetPasswordRequest, { loading }] = useMutation(RESET_PASSWORD_REQUEST, {
    onCompleted: (data) => {
      toast.success(data.resetPasswordRequest.message);

      router.push("/student/verify-otp");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    setItem("email", val.email);
    await resetPasswordRequest({
      variables: {
        resetPasswordInput: {
          email: val.email,
          role: "STUDENT",
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
        },
      },
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-4">
        <main className="flex flex-col gap-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className=" font-medium lg:text-lg text-base text-grey-500 my-4">Email Address</FormLabel>
                <CustomInput {...field} type="email" placeholder="Enter email" className="text-black" />
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="text-background lg:h-[50px] px-4 w-full rounded-[5px] mt-6 bg-primary-blue-300">
            {loading ? "Loading..." : "Continue"}
          </Button>
        </main>
        <hr className="w-full h-[2px] border-grey-200 my-4" />
        <div className="flex flex-col gap-2 items-center lg:flex-row lg:gap-6 ">
          <p className="text-foreground font-medium text-base">Remembered your password ?</p>
          <Link href="/student/sign-in">
            <Button className="bg-background border hover:text-background border-grey-200 text-primary-blue-300 px-4 h-[39px]">
              Go back to Sign in Page
            </Button>
          </Link>
        </div>
      </form>
    </Form>
  );
};

export default StudentForgotPasswordForm;
