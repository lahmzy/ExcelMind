import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import { userCookieSetter } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  employeeId: z.string(),
  password: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const LoginForm = () => {
  const router = useRouter();

  const form = useForm<FormType>({
    defaultValues: {
      employeeId: "",
      password: "",
    },
    resolver: zodResolver(FormSchema),
  });

  function submit() {
    userCookieSetter({
      accessToken: "accesstoken",
      user_type: "teacher",
      user: {
        avatarUrl: "https://ui-avatars.com/api/?name=Gooodkid High School&background=random&rounded=true&size=128",
        country: "Ghana",
        email: "test@mail.com",
        firstName: "Teacher",
        isAccountVerified: "true",
        lastName: "Teacher",
        organizationId: "8e1c3211-1e57-4d42-ba24-bc9404dfec33",
        role: "teacher",
        schoolName: "Gooodkid High School",
        state: "Greater Accra",
        userId: "1232132",
        __typename: "AuthUser",
      },
      tenantId: "079bd860-07eb-44a7-828f-a02be92fafd4",
    });

    toast.success("login successful");
    router.replace("/teacher/dashboard");
  }
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Welcome!</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Enter the login details sent to your email</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(submit)}>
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
