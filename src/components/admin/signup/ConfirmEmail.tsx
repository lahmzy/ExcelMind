import React from "react";
import useAdminAuthStore from "@/store/admin-auth-store";
import { Button } from "@/components/ui/button";
import VerifyOTPForm from "./VerifyOTPForm";

const ConfirmEmail = () => {
  const { updateStep, resetUser } = useAdminAuthStore();

  return (
    <div>
      <div className="bg-grey-100 rounded-[5px] py-2 px-4 flex justify-between items-center mb-4 lg:mb-6">
        <span className="text-xs lg:text-sm font-medium text-black">Wrong email</span>
        <Button
          variant="link"
          onClick={() => {
            updateStep(0);
            resetUser();
          }}
          className="py-0 h-auto text-primary-blue-200 text-xs lg:text-sm"
        >
          Change
        </Button>
      </div>

      <VerifyOTPForm />
    </div>
  );
};

export default ConfirmEmail;
