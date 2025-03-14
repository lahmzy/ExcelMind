"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RESET_PASSWORD_REQUEST } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
});

type FormType = z.infer<typeof FormSchema>;

const ForgotPasswordForm = () => {
  const form = useForm<FormType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(FormSchema),
  });
  const router = useRouter();
  const { orgInfo } = useOrganizationInfo();

  const [resetPasswordRequest, { loading }] = useMutation(RESET_PASSWORD_REQUEST, {
    onCompleted: (data) => {
      toast.success(data.resetPasswordRequest.message);
      const url = new URL("/admin/forgot-password-otp", window.location.origin);
      url.searchParams.set("email", form.getValues().email);
      router.push(url.toString());
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    await resetPasswordRequest({
      variables: {
        resetPasswordInput: {
          email: val.email,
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
      <form className="" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-4 lg:space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Email address</FormLabel>
                <CustomInput {...field} placeholder="Type in your email address" />
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="">
            <Button className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
              {loading ? "Loading..." : "Continue"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default ForgotPasswordForm;
