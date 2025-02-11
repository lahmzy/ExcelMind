"use client";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Card, CardContent } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import useUserInfo from "@/hooks/useUserInfo";
import { zodResolver } from "@hookform/resolvers/zod";
import ngBanks from "ng-banks";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  bankName: z.string(),
  accountNumber: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const banks = ngBanks.getBanks();

const BankForm = () => {
  const user = useUserInfo();

  const allBanks = useMemo(() => {
    if (banks) {
      return banks?.map((bank) => {
        return {
          value: bank.slug,
          label: bank.name,
        };
      });
    }
    return [];
  }, []);
  const form = useForm<FormType>({
    defaultValues: {
      bankName: "",
      accountNumber: "",
    },
    resolver: zodResolver(FormSchema),
  });
  const values = form.getValues();

  function onSubmit(val: FormType) {}
  return (
    <Card className="mx-auto lg:w-full max-w-[633px] rounded-[20px] border border-grey-200">
      <CardContent className="p-8">
        <Form {...form}>
          <form className="space-y-8">
            <SelectField
              options={allBanks ?? []}
              label="Bank"
              control={form.control}
              name="bankName"
              placeholder="e.g Access Bank"
            />
            <InputField label="Account Number" control={form.control} name="accountNumber" placeholder="e.g 12345678912" />
            {values.bankName && values.accountNumber && (
              <div className="p-4 rounded-[10px] bg-grey-100 flex items-center">
                <div className=""></div>
                <div className="space-y-1">
                  <p className="font-bold text-lg text-black">Access Bank</p>
                  <p className="text-black font-medium text-base">{values.accountNumber}</p>
                  <p>{user?.schoolName ?? ""}</p>
                </div>
              </div>
            )}
            <FormButton
              className="disabled:bg-[#09498933]"
              onClick={form.handleSubmit(onSubmit)}
              disabled={!values.accountNumber || !values.bankName}
            >
              Confirm
            </FormButton>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default BankForm;
