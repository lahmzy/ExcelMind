import { CustomInput } from "@/components/CustomInput";
import ControlledModal from "@/components/modal/ControlledModal";
import { Button } from "@/components/ui/button";
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ADMIN_CHANGE_PASSWORD } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { DEVELOPMENT_ORG_ID } from "@/lib/constant";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import SchoolForgotPasswordPopOver from "./SchoolForgotPasswordPopOver";
import SchoolProfileHeader from "./SchoolProfileHeader";
import SetNewPassword from "./SetNewPassword";
import SuccessPopOver from "./SuccessPopOver";
import VerifyEmail from "./VerifyEmail";

const FormSchema = z
  .object({
    currentPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character")
      .trim(),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character")
      .trim(),
    confirmPassword: z.string().trim(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

const ChangeSchoolPasswordForm = () => {
  const { user, isLoading } = useCurrentUser();
  const { orgInfo } = useOrganizationInfo();

  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    reValidateMode: "onChange",
    mode: "all",
  });

  const [modals, setModals] = useState({
    enterEmail: false,
    verifyEmail: false,
    changeEmail: false,
    emailChangedSuccess: false,
    passwordChangedSuccess: false,
    resetPassword: false,
  });

  const handleOpenModal = (modal: keyof typeof modals, state: boolean) => {
    setModals((prev) => ({
      enterEmail: false,
      verifyEmail: false,
      changeEmail: false,
      emailChangedSuccess: false,
      resetPassword: false,
      passwordChangedSuccess: false,
      [modal]: state, // Ensure only the target modal is open
    }));
  };

  const [adminChangePassword, { loading: resetLoading }] = useMutation(ADMIN_CHANGE_PASSWORD, {
    onCompleted: (data) => {
      toast.success(data.admin_changePassword.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = async (val: FormType) => {
    await adminChangePassword({
      variables: {
        changePasswordInput: {
          currentPassword: val.currentPassword,
          newPassword: val.newPassword,
          confirmPassword: val.confirmPassword,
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
    <React.Fragment>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          id="changeSchoolPassword"
          className="lg:max-w-[700px] w-full mx-auto bg-background rounded-lg mt-6 "
        >
          <header>
            <SchoolProfileHeader user={user || null} />
          </header>
          <main className="px-8 pb-8 flex flex-col gap-4">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Current Password</FormLabel>
                  <CustomInput {...field} type="password" placeholder="*******" className="text-black" />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">New Password</FormLabel>
                  <CustomInput {...field} type="password" placeholder="*******" className="text-black" />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Confirm Password</FormLabel>
                  <CustomInput {...field} type="password" placeholder="*******" className="text-black" />
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex">
              <Link
                href=""
                onClick={() => handleOpenModal("enterEmail", true)}
                className="text-primary-blue-200 md:text-sm text-xs font-bold text-right"
              >
                Forgot Password?
              </Link>
            </div>
          </main>
        </form>
      </Form>
      {/* controlledModals */}
      <ControlledModal
        open={modals.enterEmail || modals.changeEmail}
        handleOpen={(state) => handleOpenModal("enterEmail", state)}
        content={
          <SchoolForgotPasswordPopOver changeEmail={modals.changeEmail} onContinue={() => handleOpenModal("verifyEmail", true)} />
        }
      />
      <ControlledModal
        open={modals.verifyEmail}
        handleOpen={(state) => handleOpenModal("verifyEmail", state)}
        content={
          <VerifyEmail
            onContinue={() => handleOpenModal("resetPassword", true)}
            onPrev={() => handleOpenModal("changeEmail", true)}
            onEmailSuccess={() => handleOpenModal("emailChangedSuccess", true)}
          />
        }
      />
      <ControlledModal
        open={modals.resetPassword}
        handleOpen={(state) => handleOpenModal("resetPassword", state)}
        content={<SetNewPassword onContinue={() => handleOpenModal("passwordChangedSuccess", true)} />}
      />
      <ControlledModal
        open={modals.passwordChangedSuccess || modals.emailChangedSuccess}
        handleOpen={(state) => handleOpenModal("verifyEmail", state)}
        content={<SuccessPopOver passwordChangedSuccess={modals.passwordChangedSuccess} />}
      />
    </React.Fragment>
  );
};

export default ChangeSchoolPasswordForm;
