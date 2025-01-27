import React from "react";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";

const CustomInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, type, ...props }, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="relative">
      <input
        type={type === "password" && showPassword ? "text" : type}
        className={cn(
          "flex h-auto text-grey-400 placeholder:text-sm px-5 py-2 lg:p-3 w-full text-sm border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-[5px] border-grey-200",
          className
        )}
        ref={ref}
        {...props}
      />

      {type === "password" && (
        <button
          type="button"
          className="absolute inset-y-0 right-0 flex items-center px-4 text-grey-400"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? (
            <EyeOff className="size-[14px] lg:size-4" />
          ) : (
            <Eye className="size-[14px] lg:size-4" />
          )}
        </button>
      )}
    </div>
  );
});
CustomInput.displayName = "CustomInput";

export { CustomInput };
