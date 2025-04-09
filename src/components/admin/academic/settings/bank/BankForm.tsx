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
  const { data, isLoading } = useBankList();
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

  const values = form.getValues();

  useEffect(() => {
    if (bankInfo && bankInfo.length > 0) {
      const info = bankInfo[0];
      form.reset({
        accountName: info.accountName,
        accountNumber: info.accountNumber,
        bankName: info.bankName,
      });
    }
  }, [bankInfo]);

  const [retrieveBankAccountName, { loading, data: bankQueryResult }] = useMutation(RETRIEVE_BANK_ACCOUNT_NAME, {
    variables: { bankCode: values.bankCode, accountNumber: values.accountNumber },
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

  const debouncedSearch = useCallback(
    debounce((value, code) => {
      getBankUserInfo(value, code);
    }, 300),
    [values.bankCode, values.bankName, values.accountNumber],
  );

  async function getBankUserInfo(val: string, bankCode: string) {
    if (val && bankCode) {
      try {
        await retrieveBankAccountName({
          variables: {
            bankCode: bankCode,
            accountNumber: val,
          },
        });
      } catch (error) {
        console.log(error);
      }
    }
  }

  async function onSubmit(val: FormType) {
    try {
      await createBankAccount({
        variables: {
          createBankAccountInput: {
            accountName: val.accountName,
            accountNumber: val.accountNumber,
            bankCode: val.bankCode,
            bankName: val.bankName,
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Card className="mx-auto lg:w-full max-w-[633px] rounded-[20px] border border-grey-200">
      <CardContent className="p-8">
        <Form {...form}>
          {isLoading ? (
            <div className="space-y-8">
              <Skeleton className="h-14" />
              <Skeleton className="h-14" />
            </div>
          ) : (
            <form className="space-y-8">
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
                              {field.value ? data?.find((item) => item.name === field.value)?.name : "e.g Access Bank"}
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
                              {data
                                ?.slice()
                                .sort((a, b) => a.name.localeCompare(b.name))
                                ?.map((data) => (
                                  <CommandItem
                                    key={data.code}
                                    value={data.name}
                                    onSelect={(e) => {
                                      field.onChange(e);
                                      form.setValue("bankCode", data.code);
                                      const number = form.getValues("accountNumber");
                                      debouncedSearch(number, data.code);
                                      setOpen(false);
                                    }}
                                  >
                                    <Check
                                      className={cn("mr-2 h-4 w-4", field.value === data.name ? "opacity-100" : "opacity-0")}
                                    />
                                    {data.name}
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
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          const bank = form.getValues("bankCode");
                          debouncedSearch(e.target.value, bank);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {loading ? (
                <div className="flex justify-center">
                  <Loader className="animate-spin" />
                </div>
              ) : bankQueryResult?.retrieveBankAccountName.data.accountName ? (
                <div className="p-4 rounded-[10px] bg-grey-100 flex items-center">
                  <div className=""></div>
                  <div className="space-y-1">
                    <p className="font-bold text-lg text-black">{values.bankName}</p>
                    <p className="text-black font-medium text-base">{values.accountNumber}</p>
                    <p>{values.accountName ?? ""}</p>
                  </div>
                </div>
              ) : null}

              {errMsg && !loading && (
                <div className="px-4 py-[16.5px] bg-grey-100 rounded-[10px]">
                  <p className="text-black text-sm font-bold">{errMsg}</p>
                </div>
              )}

              <FormButton
                className="disabled:bg-[#09498933]"
                onClick={form.handleSubmit(onSubmit)}
                disabled={!values.accountNumber || !values.bankName || !values.accountName}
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
