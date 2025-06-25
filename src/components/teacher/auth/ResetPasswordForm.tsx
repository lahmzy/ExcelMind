"use client";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import { TEACHER_CHANGE_PASSWORD, UPDATE_TEACHER_PASSWORD } from "@/hooks/graphql/mutations/teacher/auth/mutation";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character")
      .trim(),
    confirmPassword: z.string(),
  })
  .refine((val) => val.password === val.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

interface ResetPasswordFormProp {
  forgotten?: boolean;
}

const ResetPasswordForm: FC<ResetPasswordFormProp> = ({ forgotten }) => {
  const router = useRouter();
  const { getItem } = useLocalStorage();
  const { orgInfo } = useOrganizationInfo();
  const form = useForm<FormType>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const [updateTeacherPassword, { loading: resetLoading }] = useMutation(UPDATE_TEACHER_PASSWORD, {
    onCompleted: (data) => {
      toast.success(data.updatePassword.message);
      router.replace("/teacher/sign-in");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [changePassword, { loading }] = useMutation(TEACHER_CHANGE_PASSWORD, {
    onCompleted: (data) => {
      toast.success(data.changePassword.message);
      router.replace("/teacher/sign-in");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    if (forgotten) {
      await updateTeacherPassword({
        variables: {
          updatePasswordInput: {
            password: val.password,
            otpCode: getItem("otp"),
            role: "TEACHER",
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
            password: val.password,
          },
        },
      });
    }
  };
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="font-bold text-xl text-black mb-2">Please enter your new password</h1>
        <p className="text-grey-500 text-sm leading-[18.9px]">Make it strong and remember to keep it safe.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-5 mb-9">
            <InputField control={form.control} name="password" label="Password" placeholder="********" type="password" />
            <InputField
              control={form.control}
              type="password"
              name="confirmPassword"
              label="Confirm Password"
              placeholder="*********"
            />
          </div>
          <div className="">
            <FormButton isLoading={loading || resetLoading}>Continue</FormButton>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ResetPasswordForm;
