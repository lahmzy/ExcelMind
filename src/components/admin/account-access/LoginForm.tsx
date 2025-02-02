"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { LOGIN } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { userCookieSetter } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const LoginForm = () => {
  const router = useRouter();
  const [loginOrganization, { loading }] = useMutation(LOGIN);

  const form = useForm<FormType>({
    defaultValues: {
      password: "",
      email: "",
    },
    resolver: zodResolver(FormSchema),
  });

  async function onSubmit(val: FormType) {
    try {
      const response = await loginOrganization({
        variables: {
          loginInput: {
            email: val.email,
            password: val.password,
          },
        },
      });

      if (response?.data?.login?.status === "success") {
        userCookieSetter({
          accessToken: response?.data?.login?.data?.accessToken as string,
          user: response?.data?.login?.data?.user,
          user_type: response?.data?.login?.data?.user?.role,
        });

        toast.success("Login successful");
        router.replace("/admin/dashboard");
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message);
      console.log(err);
    }
  }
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
                  <CustomInput {...field} />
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
          <Button type="submit" className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
            {loading ? "Loading..." : "Sign in"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default LoginForm;
