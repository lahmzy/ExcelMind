'use client';
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import { LOGIN } from "@/hooks/graphql/mutations/login";
// import { TEACHER_LOGIN } from "@/hooks/graphql/mutations/teacher/auth/mutation";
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
  email: z.string(),
  password: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const LoginForm = () => {
  const router = useRouter();
  const { orgInfo } = useOrganizationInfo();
  const form = useForm<FormType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const [loginParent, { loading }] = useMutation(LOGIN, {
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
        router.replace("/parent/change-password");
      } else {
        router.replace("/parent/dashboard");
      }

      toast.success(data.login.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    await loginParent({
      variables: {
        loginInput: {
          email: val.email,
          password: val.password,
          role: "PARENT",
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
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Welcome!</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Enter the login details sent to your email</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-5 mb-9">
            <InputField control={form.control} name="email" type="email" label="Parent Email" placeholder="EG. parent@mail.com" />
            <div className="space-y-2">
              <InputField control={form.control} type="password" name="password" label="Password" placeholder="*******" />
              <div className="flex justify-end">
                <Link href="/parent/forgot-password" className="text-primary-blue-300 text-xs font-medium text-right">
                  Forgot Password?
                </Link>
              </div>
            </div>
          </div>
          <div className="">
            <FormButton isLoading={loading}>Continue</FormButton>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LoginForm;
