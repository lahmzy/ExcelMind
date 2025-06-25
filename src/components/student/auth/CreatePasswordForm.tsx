import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { STUDENT_CHANGE_PASSWORD, UPDATE_STUDENT_PASSWORD } from "@/hooks/graphql/mutations/students/auth/mutation";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { FC } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character").trim()
    ,
    confirmNewPassword: z.string().trim(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match",
    path: ["confirmNewPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

interface CreatePasswordFormProps {
  resetPasswordForm?: boolean;
}

const CreatePasswordForm: FC<CreatePasswordFormProps> = ({ resetPasswordForm }) => {
  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
    reValidateMode: "onChange",
    mode: "all",
  });

  const router = useRouter();
  const { getItem } = useLocalStorage();
  const { orgInfo } = useOrganizationInfo();

  const [updateStudentPassword, { loading: resetLoading }] = useMutation(UPDATE_STUDENT_PASSWORD, {
    onCompleted: (data) => {
      toast.success(data.updatePassword.message);
      router.replace("/student/reset-success");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [changePassword, { loading }] = useMutation(STUDENT_CHANGE_PASSWORD, {
    onCompleted: (data) => {
      toast.success(data.changePassword.message);
      router.replace("/student/sign-in");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    if (resetPasswordForm) {
      await updateStudentPassword({
        variables: {
          updatePasswordInput: {
            password: val.newPassword,
            otpCode: getItem("otp"),
            role: "STUDENT",
            email: getItem("email"),
          },
        },
        context: {
          headers: {
            "x-tenant-id": process.env.NODE_ENV === "development" ? DEVELOPMENT_ORG_ID : orgInfo?.id,
          },
        },
      });
    } else {
      await changePassword({
        variables: {
          changePasswordInput: {
            password: val.newPassword,
          },
        },
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-4">
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">New Password</FormLabel>
              <CustomInput showLock {...field} type="password" placeholder="New Password" className="text-black lg:pl-10 pl-10" />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmNewPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Confirm New Password</FormLabel>
              <CustomInput
                showLock
                {...field}
                type="password"
                placeholder="Confirm New Password"
                className=" text-black lg:pl-10 pl-10"
              />
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="text-background lg:h-[50px] px-4 w-full rounded-[5px] mt-3 bg-primary-blue-300">
          {loading || resetLoading ? "Loading" : "Continue"}
        </Button>
      </form>
    </Form>
  );
};

export default CreatePasswordForm;
