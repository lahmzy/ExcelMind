"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character"),
});

type FormType = z.infer<typeof FormSchema>;

const StudentSignInForm = () => {
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (val: FormType) => {
    console.log("5");
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Email Address</FormLabel>
              <FormControl>
                <CustomInput {...field} type="email" placeholder="E.g. ABC@excelminds.com" className="text-black" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500"> Password</FormLabel>
              <CustomInput {...field} type="password" placeholder="*****" className=" text-black" />
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex">
          <Link href="/student/forgot-password" className="text-primary-blue-200 md:text-sm text-xs font-bold text-right">
            Forgot Password?
          </Link>
        </div>
        <Button type="submit" className="text-background lg:h-[50px] px-4 rounded-[5px] mt-3 bg-primary-blue-300">
          Continue
        </Button>
      </form>
    </Form>
  );
};

export default StudentSignInForm;
