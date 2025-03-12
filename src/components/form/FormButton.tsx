import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";
import React from "react";
import { Button, ButtonProps } from "../ui/button";

interface Props extends ButtonProps {
  isLoading?: boolean;
}
const FormButton = ({ isLoading, children, className, disabled, ...rest }: Props) => {
  return (
    <Button
      className={cn("py-[14px] w-full h-auto text-base font-medium text-white bg-[#094989]", className)}
      disabled={isLoading || disabled}
      {...rest}
    >
      {isLoading ? <Loader className="animate-spin" /> : children}
    </Button>
  );
};

export default FormButton;
