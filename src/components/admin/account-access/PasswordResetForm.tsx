"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";

const FormSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(
        /^(?=.*[0-9])(?=.*[!@#$%^&*])/,
        "Password must contain one number and one special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

const PasswordResetForm = () => {
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const router = useRouter();

  const form = useForm<FormType>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const passwordField = form.watch("password");

  useEffect(() => {
    if (passwordField) {
      const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
      const isValid = regex.test(passwordField);
      setIsPasswordValid(isValid);
      console.log("Password valid:", isValid);
    }
  }, [passwordField]);

  function onSubmit(val: FormType) {
    console.log(val);
    router.push("/admin/reset-success");
  }

  console.log(form.formState.errors);
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-4 mb-6">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">
                  Password
                </FormLabel>
                <CustomInput
                  placeholder="*********"
                  {...field}
                  type="password"
                />
                <FormDescription className="flex gap-3 bg-grey-100 rounded-[5px] px-4 py-2">
                  <span>
                    <ThumbsUp
                      className={cn(
                        "size-[14px] lg:size-4 text-accent-orange-200",
                        isPasswordValid && "text-green-800"
                      )}
                    />
                  </span>
                  <span className="text-xs leading-[16.2px] lg:text-sm font-medium lg:leading-[18.9px] text-grey-500">
                    Passwords should be at least 8 characters, one number and a
                    special character
                  </span>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">
                  Confirm Password
                </FormLabel>
                <CustomInput
                  placeholder="*********"
                  {...field}
                  type="password"
                />
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="">
          <Button className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base">
            Reset Password
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default PasswordResetForm;
