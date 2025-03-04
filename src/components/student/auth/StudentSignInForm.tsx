"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { userCookieSetter } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { STUDENT_LOGIN } from "@/hooks/graphql/mutations/students/auth/mutation";
import { useMutation } from "@apollo/client";

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
});

type FormType = z.infer<typeof FormSchema>;

const StudentSignInForm = () => {
  const { orgInfo} = useOrganizationInfo();
  const router = useRouter();
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // userCookieSetter({
  //   accessToken: "accesstoken",
  //   user_type: "student",
  //   user: {
  //     avatarUrl: "https://ui-avatars.com/api/?name=Gooodkid High School&background=random&rounded=true&size=128",
  //     country: "Ghana",
  //     email: "test@mail.com",
  //     firstName: "Student",
  //     isAccountVerified: "true",
  //     lastName: "Student",
  //     organizationId: "8e1c3211-1e57-4d42-ba24-bc9404dfec33",
  //     role: "student",
  //     schoolName: "Gooodkid High School",
  //     state: "Greater Accra",
  //     userId: "12321321",
  //     __typename: "AuthUser",
  //   },
  //   tenantId: process.env.NODE_ENV === "development" ? "079bd860-07eb-44a7-828f-a02be92fafd4" : orgInfo?.id || "",
  // });

  // toast.success("login successful");
  // router.replace("/student/dashboard");

   const [loginStudent, { loading }] = useMutation(STUDENT_LOGIN, {
      onCompleted: (data) => {
        console.log(data?.login.data.user.hasPasswordChanged, "hey")

        userCookieSetter({
          accessToken: data.login.data.accessToken,
          user_type: data.login.data.user.role,
          user: data?.login.data.user,
          tenantId: process.env.NODE_ENV === "development" ? "67a1fde0-41ac-4fe5-914a-841f5b7f3d20" : orgInfo?.id || data.login.data.user.organizationId,
        });
        
        if(!(data.login.data.user.hasPasswordChanged)){      
          router.replace("/student/create-password")
        }else{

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
          role:"STUDENT"
        },
      },
      context: {
        headers: {
          "x-tenant-id": process.env.NODE_ENV === "development" ? "67a1fde0-41ac-4fe5-914a-841f5b7f3d20" : orgInfo?.id,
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
