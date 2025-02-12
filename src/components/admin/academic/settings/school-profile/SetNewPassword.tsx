import React,{FC,useState,useEffect} from 'react'
import { CustomInput } from "@/components/CustomInput";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import ChangeSchoolPasswordSubmitButton from "./ChangeSchoolPasswordSubmitButton";
import PopOverHeader from "./PopOverHeader";
import { ThumbsUp } from "lucide-react";
import { cn } from '@/lib/utils';

const FormSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])/, "Password must contain one number and one special character"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof FormSchema>;

interface SetNewPasswordProps {
    onContinue: () => void;
  }


const SetNewPassword:FC<SetNewPasswordProps> = ({onContinue}) => {
  const [isPasswordValid, setIsPasswordValid] = useState(false);

  const form = useForm<FormType>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const passwordField = form.watch("password");

  useEffect(() => {
    if (passwordField) {
      const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
      const isValid = regex.test(passwordField);
      setIsPasswordValid(isValid);
      console.log("Password valid:", isValid);
    }
  }, [passwordField]);

  const onSubmit = async (val: FormType) => {

    onContinue()
    console.log(val);
  };

  return (
    <div className='bg-background px-6 pt-10 pb-8 rounded-lg'>
      <PopOverHeader title="Set New Password" />
     
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex flex-col gap-6 pt-6">
        <main className="flex flex-col gap-2">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">New Password</FormLabel>
                <CustomInput placeholder="*********" {...field} type="password" />
                <FormDescription className="flex gap-3 bg-grey-100 rounded-[5px] px-4 py-2">
                  <span>
                    <ThumbsUp
                      className={cn("size-[14px] lg:size-4 text-accent-orange-200", isPasswordValid && "text-green-900")}
                    />
                  </span>
                  <span className="text-xs leading-[16.2px] lg:text-sm font-medium lg:leading-[18.9px] text-grey-500">
                    Passwords should be at least 8 characters, one number and a special character
                  </span>
                </FormDescription>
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
                <CustomInput placeholder="*********" {...field} type="password" />
                <FormMessage />
              </FormItem>
            )}
          />
        </main>
         <ChangeSchoolPasswordSubmitButton submitText='Reset Passowrd'/>
        </form>
      </Form>
    </div>
  )
}

export default SetNewPassword