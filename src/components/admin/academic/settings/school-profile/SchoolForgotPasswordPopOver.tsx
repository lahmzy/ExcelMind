import { CustomInput } from "@/components/CustomInput";
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RESET_PASSWORD_REQUEST } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useLocalStorage from "@/hooks/useLocalStorage";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { FC, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import ChangeSchoolPasswordSubmitButton from "./ChangeSchoolPasswordSubmitButton";
import PopOverHeader from "./PopOverHeader";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";

interface SchoolForgotPasswordPopOverProps {
  onContinue: () => void;
  changeEmail?: boolean;
}

const FormSchema = z.object({
  email: z.string().email().toLowerCase(),
});

type FormType = z.infer<typeof FormSchema>;

const SchoolForgotPasswordPopOver: FC<SchoolForgotPasswordPopOverProps> = ({ onContinue, changeEmail }) => {
  const { setItem } = useLocalStorage();
  const { orgInfo } = useOrganizationInfo();
  const form = useForm<FormType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const [forgotSchoolPassword, { loading }] = useMutation(RESET_PASSWORD_REQUEST, {
    onCompleted: (data) => {
      toast.success(data.resetPasswordRequest.message);
      onContinue();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    setItem("email", val.email);

    await forgotSchoolPassword({
      variables: {
        resetPasswordInput: {
          role: "OWNER",
          email: val.email,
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
    <div className="bg-background px-6 pt-10 pb-8 rounded-lg ">
      <PopOverHeader
        title={changeEmail ? "Change School Email" : "Forgot Password"}
        subTitle={changeEmail ? "" : "No worries! We`ll send a reset code to your email address."}
      />
      <Form {...form}>
        <form id="changeEmail" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6 pt-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">
                  {changeEmail ? "New Email" : "Email Address"}
                </FormLabel>
                <CustomInput placeholder="Type in your email address" {...field} type="email" />
                <FormMessage />
              </FormItem>
            )}
          />
          <ChangeSchoolPasswordSubmitButton isSubmitting={loading} formId="changeEmail" submitText="Continue" />
        </form>
      </Form>
    </div>
  );
};

export default SchoolForgotPasswordPopOver;
