"use client";

import LoginForm from "@/components/parent/auth/LoginForm";
import { Badge } from "@/components/ui/badge";
import React from "react";

const SignIn = () => {
  return (
    <div>
      <Badge className="mb-[14px] hover:bg-primary-teal-300 bg-primary-teal-300 text-white py-[6px] px-[14px] text-sm tracking-[0%] font-medium rounded-[2px]  ">
        Parents
      </Badge>
      <LoginForm />
    </div>
  );
};

export default SignIn;
