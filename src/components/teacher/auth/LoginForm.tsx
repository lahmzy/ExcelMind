import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  employeeId: z.string(),
  password: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const LoginForm = () => {
  const form = useForm<FormType>({
    defaultValues: {
      employeeId: "",
      password: "",
    },
    resolver: zodResolver(FormSchema),
  });
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Welcome!</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Enter the login details sent to your email</p>
      </div>
      <Form {...form}>
        <form>
          <div className="space-y-5 mb-9">
            <InputField control={form.control} name="employeeId" label="Employee ID" placeholder="EG. ZO.CreasentMHS2021" />
            <div className="space-y-2">
              <InputField control={form.control} type="password" name="password" label="Password" placeholder="*******" />
              <div className="flex justify-end">
                <Link href="/teacher/forgot-password" className="text-primary-blue-300 text-xs font-medium text-right">
                  Forgot Password?
                </Link>
              </div>
            </div>
          </div>
          <div className="">
            <FormButton>Continue</FormButton>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LoginForm;
