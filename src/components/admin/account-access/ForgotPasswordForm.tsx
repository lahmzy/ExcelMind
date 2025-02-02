"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { useMutation } from "@apollo/client";
import { RESET_PASSWORD_REQUEST } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

const FormSchema = z.object({
  email: z.string().email(),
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
  const [resetPasswordRequest, { loading }] = useMutation(RESET_PASSWORD_REQUEST);

  async function onSubmit(val: FormType) {
    try {
      const response = await resetPasswordRequest({
        variables: {
          resetPasswordInput: {
            email: val.email,
          },
        },
      });

      if (response.data?.resetPasswordRequest?.status === "success") {
        toast.success(response.data.resetPasswordRequest.message);
      }

      router.push(`/admin/forgot-password-otp?email=${val.email}`);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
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
