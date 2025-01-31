import React from "react";
import { Button, ButtonProps } from "../ui/button";
import { cn } from "@/lib/utils";

const FormButton = ({ children, className, ...rest }: ButtonProps) => {
  return (
    <Button {...rest} className={cn("py-[14px] w-full h-auto text-base font-medium text-white bg-[#094989]", className)}>
      {children}
    </Button>
  );
};

export default FormButton;
