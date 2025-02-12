import React,{FC} from 'react'
import PopOverHeader from './PopOverHeader';
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { CustomInput } from '@/components/CustomInput';
import ChangeSchoolPasswordSubmitButton from './ChangeSchoolPasswordSubmitButton';

interface SchoolForgotPasswordPopOverProps {
    onContinue: () => void;
    changeEmail?:boolean
  }

  const FormSchema = z.object({
    email: z.string().email(),
  })


type FormType = z.infer<typeof FormSchema>;

const SchoolForgotPasswordPopOver:FC<SchoolForgotPasswordPopOverProps> = ({onContinue,changeEmail}) => {

  const form = useForm<FormType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = async (val:FormType) => {
    console.log(val)
    onContinue()
  }

  return (
    <div className='bg-background px-6 pt-10 pb-8 rounded-lg '>
      <PopOverHeader title={changeEmail ? "Change School Email" : "Forgot Password"} subTitle={changeEmail ? "" : 'No worries! We`ll send a reset code to your email address.'} />
      <Form {...form}>
        <form id="changeEmail" onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-6 pt-6'>
        <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">{changeEmail ? "New Email" : "Email Address"}</FormLabel>
                <CustomInput placeholder="Type in your email address" {...field} type="email" />
                <FormMessage />
              </FormItem>
          )}
            />
          <ChangeSchoolPasswordSubmitButton formId="changeEmail" submitText='Continue' />
        </form>
      </Form>
    </div>
  )
}

export default SchoolForgotPasswordPopOver