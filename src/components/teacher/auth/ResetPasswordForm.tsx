"use client";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z
  .object({
    password: z.string(),
    confirmPassword: z.string(),
  })
  .refine((val) => val.password === val.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const ResetPasswordForm = () => {
  const form = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(FormSchema),
  });
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Please enter your new password</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Make it strong and remember to keep it safe.</p>
      </div>
      <Form {...form}>
        <form>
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
            <FormButton>Sign me in</FormButton>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ResetPasswordForm;
