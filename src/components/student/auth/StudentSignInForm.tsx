"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { STUDENT_LOGIN } from "@/hooks/graphql/mutations/students/auth/mutation";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { userCookieSetter } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  email: z.string().email().toLowerCase().trim(),
  password: z.string().min(8, "Password must be at least 8 characters long").trim(),
});

type FormType = z.infer<typeof FormSchema>;

const StudentSignInForm = () => {
  const { orgInfo } = useOrganizationInfo();
  const router = useRouter();
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    reValidateMode: "onChange",
    mode: "all",
  });

  const [loginStudent, { loading }] = useMutation(STUDENT_LOGIN, {
    onCompleted: (data) => {
      userCookieSetter({
        accessToken: data.login.data.accessToken,
        refreshToken: data.login.data.refreshToken,
        user_type: data.login.data.user.role,
        user: data?.login.data.user,
        tenantId:
          process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id || data.login.data.user.organizationId,
      });

      if (!data.login.data.user.hasPasswordChanged) {
        router.replace("/student/create-password");
      } else {
        router.replace("/student/dashboard");
      }

      toast.success(data.login.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    await loginStudent({
      variables: {
        loginInput: {
          email: val.email,
          password: val.password,
          role: "STUDENT",
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
          "x-request-refresh-token": "true",
        },
      },
    });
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
          {loading ? "Loading" : "Continue"}
        </Button>
      </form>
    </Form>
  );
};

export default StudentSignInForm;
