"use client";
import { CustomInput } from "@/components/CustomInput";
import FormButton from "@/components/form/FormButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { CREATE_BANK_ACCOUNT, RETRIEVE_BANK_ACCOUNT_NAME } from "@/hooks/graphql/mutations/admin/settings/mutation";
import useBankList from "@/hooks/graphql/queries/admin/useBankList";
import useOrganisationBank, { GET_ORGANISATION_BANK } from "@/hooks/graphql/queries/admin/useOrganisationBank";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { debounce } from "lodash";
import { Check, ChevronsUpDown, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";



const FormSchema = z.object({
  bankName: z.string().min(2, { message: "Bank is required" }),
  accountNumber: z.string().min(3, { message: "Account Number is required" }),
  accountName: z.string(),
  bankCode: z.string().min(2, { message: "Select a bank" }),
});

type FormType = z.infer<typeof FormSchema>;

const BankForm = () => {
  const [open, setOpen] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const { data: bankList, isLoading: isBankListLoading } = useBankList();
  const { bankInfo } = useOrganisationBank();
  const router = useRouter();

  const form = useForm<FormType>({
    defaultValues: {
      bankName: "",
      accountNumber: "",
      accountName: "",
      bankCode: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const [retrieveBankAccountName, { loading: isRetrieving }] = useMutation(RETRIEVE_BANK_ACCOUNT_NAME, {
    onCompleted: (data) => {
      setErrMsg("");
      form.setValue("accountName", data.retrieveBankAccountName.data.accountName);
    },
    onError: (error) => {
      setErrMsg(error.message);
    },
  });

  const [createBankAccount, { loading: isCreating }] = useMutation(CREATE_BANK_ACCOUNT, {
    onCompleted: (data) => {
      toast.success(data.createBankAccount.message);
      router.push("/admin/academic/settings?tab=bank-account");
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_ORGANISATION_BANK }],
  });

  useEffect(() => {
    if (bankInfo?.length) {
      const info = bankInfo[0];
      form.reset({
        accountName: info.accountName,
        accountNumber: info.accountNumber,
        bankName: info.bankName,
      });
    }
  }, [bankInfo]);

  const debouncedRetrieveBankInfo = useCallback(
    debounce((accountNumber, bankCode) => {
      if (accountNumber && bankCode) {
        retrieveBankAccountName({
          variables: { bankCode, accountNumber },
        });
      }
    }, 300),
    [retrieveBankAccountName]
  );

  const handleBankSelect = (bankName: string, bankCode: string) => {
    form.setValue("bankName", bankName);
    form.setValue("bankCode", bankCode);
    const accountNumber = form.getValues("accountNumber");
    debouncedRetrieveBankInfo(accountNumber, bankCode);
    setOpen(false);
  };

  const handleAccountNumberChange = (value: string) => {
    form.setValue("accountNumber", value);
    const bankCode = form.getValues("bankCode");
    debouncedRetrieveBankInfo(value, bankCode);
  };

  const onSubmit = async (values: FormType) => {
    try {
      await createBankAccount({
        variables: {
          createBankAccountInput: {
            accountName: values.accountName,
            accountNumber: values.accountNumber,
            bankCode: values.bankCode,
            bankName: values.bankName,
          },
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Card className="mx-auto lg:w-full max-w-[633px] rounded-[20px] border border-grey-200">
      <CardContent className="p-8">
        <Form {...form}>
          {isBankListLoading ? (
            <div className="space-y-8">
              <Skeleton className="h-14" />
              <Skeleton className="h-14" />
            </div>
          ) : (
            <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="bankName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Bank</FormLabel>
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className="flex h-auto justify-between py-2 text-sm lg:p-4 w-full border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-[5px] border-grey-200"
                          >
                            <span className={cn("", !field.value && "text-grey-400")}>
                              {field.value || "e.g Access Bank"}
                            </span>
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="p-0 w-full">
                        <Command className="w-full">
                          <CommandInput placeholder="e.g Search Bank" className="w-full" />
                          <CommandList>
                            <CommandEmpty>No item found.</CommandEmpty>
                            <CommandGroup>
                              {bankList
                                ?.slice()
                                .sort((a, b) => a.name.localeCompare(b.name))
                                ?.map((bank) => (
                                  <CommandItem
                                    key={bank.code}
                                    value={bank.name}
                                    onSelect={() => handleBankSelect(bank.name, bank.code)}
                                  >
                                    <Check
                                      className={cn("mr-2 h-4 w-4", field.value === bank.name ? "opacity-100" : "opacity-0")}
                                    />
                                    {bank.name}
                                  </CommandItem>
                                ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="accountNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">Account Number</FormLabel>
                    <FormControl>
                      <CustomInput
                        placeholder="e.g 12345678912"
                        {...field}
                        onChange={(e) => handleAccountNumberChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {isRetrieving ? (
                <div className="flex justify-center">
                  <Loader className="animate-spin" />
                </div>
              ) : form.getValues("accountName") ? (
                <div className="p-4 rounded-[10px] bg-grey-100 flex items-center">
                  <div className="space-y-1">
                    <p className="font-bold text-lg text-black">{form.getValues("bankName")}</p>
                    <p className="text-black font-medium text-base">{form.getValues("accountNumber")}</p>
                    <p>{form.getValues("accountName")}</p>
                  </div>
                </div>
              ) : null}

              {errMsg && !isRetrieving && (
                <div className="px-4 py-[16.5px] bg-grey-100 rounded-[10px]">
                  <p className="text-black text-sm font-bold">{errMsg}</p>
                </div>
              )}

              <FormButton
                className="disabled:bg-[#09498933]"
                type="submit"
                disabled={
                  !form.getValues("accountNumber") ||
                  !form.getValues("bankName") ||
                  !form.getValues("accountName")
                }
                isLoading={isCreating}
              >
                Confirm
              </FormButton>
            </form>
          )}
        </Form>
      </CardContent>
    </Card>
  );
};

export default BankForm;
