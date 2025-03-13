"use client";

import { CustomInput } from "@/components/CustomInput";
import FormButton from "@/components/form/FormButton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { LOGIN } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { useOrganizations } from "@/hooks/graphql/queries/useOrganizations";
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
  email: z.string().email().toLowerCase(),
  password: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const LoginForm = () => {
  const router = useRouter();
  const form = useForm<FormType>({
    defaultValues: {
      password: "",
      email: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const { orgInfo, isLoading } = useOrganizationInfo();
  const { orgInfo: orgs } = useOrganizations();
  console.log({ orgs });

  const [loginOrganization, { loading }] = useMutation(LOGIN, {
    onCompleted: (data) => {
      console.log({ data });
      userCookieSetter({
        accessToken: data.login.data.accessToken,
        user_type: data.login.data.user.role,
        user: data?.login.data.user,
        tenantId: data.login.data.user.organizationId,
      });

      toast.success(data.login.message);
      router.replace("/admin/dashboard");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // uthreInfo 21e34a5d-f7c5-4c6a-ab18-c905f9ea6576
  // defaultInfo a7fa46d6-6304-41d9-92b2-2266bd7ada2f
  console.log({ orgInfo });
  const onSubmit = async (val: FormType) => {
    await loginOrganization({
      variables: {
        loginInput: {
          email: val.email,
          password: val.password,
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
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-4 mb-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">School email address</FormLabel>
                <FormControl>
                  <CustomInput {...field} placeholder="Type in your email address" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div>
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Password</FormLabel>
                  <FormControl>
                    <CustomInput {...field} type="password" placeholder="*******" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Link
              href="/admin/forgot-password"
              className="font-bold text-xs hover:text-primary-blue-300 text-primary-blue-200 mt-2"
            >
              Forgot Password
            </Link>
          </div>
        </div>

        <div className="">
          <FormButton isLoading={isLoading || loading}>{loading ? "Loading..." : "Sign in"}</FormButton>
        </div>
      </form>
    </Form>
  );
};

export default LoginForm;
