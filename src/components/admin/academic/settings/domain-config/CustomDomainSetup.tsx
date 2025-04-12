"use client";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ADD_CUSTOM_DOMAIN, CHECK_DOMAIN_STATUS } from "@/hooks/graphql/mutations/admin/settings/mutation";
import useOrganisationDomain from "@/hooks/graphql/queries/admin/useOrganizationDomain";
import useLocalStorage from "@/hooks/useLocalStorage";
import { useDomainStore } from "@/store/domain-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { InfoCircle, Refresh, TickCircle, Warning2 } from "iconsax-react";
import { Loader } from "lucide-react";
import React, { FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";

const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-_]+\.)+[a-zA-Z]{2,}$/;

const FormSchema = z.object({
  name: z.string().min(3, "Domain name too short").regex(domainRegex, "Invalid domain format (e.g., example.com)"),
});

type FormType = z.infer<typeof FormSchema>;

interface DomainStatusProps {
  status: "pending" | "rejected" | "approved" | "start";
  domainInput: string;
}

function DomainStatus({ status, domainInput }: DomainStatusProps) {
  const { orgDomainInfo} = useOrganisationDomain();
  const { setDomainStatus } = useDomainStore();

  const [checkDomainStatus, { loading: statusCheckLoading }] = useMutation(CHECK_DOMAIN_STATUS, {
    onCompleted: (data) => {
      toast.success(data.admin_checkCustomDomainStatus.message);

      if (data.admin_checkCustomDomainStatus.data.isVerified) {
        setDomainStatus("approved");
      }
    },
    onError: (error) => {
      toast.error(error.message);
      setDomainStatus("rejected");
    },
  });

  const handleConnectionTest = async () => {
    if (!domainInput) {
      toast.error("please enter test domain name");
      return;
    }

    const findSpecificDomainAttributes = orgDomainInfo?.find((item) => item.host === domainInput);



    await checkDomainStatus({
      variables: {
        checkCustomDomainInput: {
          domainId: findSpecificDomainAttributes?.id,
        },
      },
    });
  };

  if (status === "pending") {
    return (
      <div className="px-4 py-3 rounded-[10px] bg-[#F8A60A26] flex items-start gap-3">
        <InfoCircle color="#F8A60A" size={20} />
        <div className="flex gap-6 items-center">
          <div className="flex-1 text=[#000]">
            <p className="font-bold text-sm">DNS verification pending</p>
            <p className="mt-1 text-sm">We are verifying your DNS records. This may take up to 24 hours.</p>
          </div>
          <Button
            type="button"
            onClick={handleConnectionTest}
            className="rounded-[100px] hover:bg-accent py-2 px-3 h-auto shadow-none bg-white text-[#000]  text-sm"
          >
            {statusCheckLoading ? <Loader className="animate-spin" /> : <Refresh color="#000" size={14} />} Test Connection
          </Button>
        </div>
      </div>
    );
  }
  if (status === "approved") {
    return (
      <div className="px-4 py-3 rounded-[10px] bg-[#4BB54326] flex items-start gap-3">
        <TickCircle color="#4BB543" size={20} />
        <div className="flex gap-6 items-center">
          <div className="flex-1 text=[#000]">
            <p className="font-bold text-sm">Domain active</p>
            <p className="mt-1 text-sm">Your domain is properly configured and active.</p>
          </div>
        </div>
      </div>
    );
  }
  if (status === "rejected") {
    return (
      <div className="px-4 py-3 rounded-[10px] bg-[#DB4A3533] flex items-start gap-3">
        <InfoCircle color="#DB4A35" size={20} />
        <div className="flex gap-6 items-center">
          <div className="flex-1 text=[#000]">
            <p className="font-bold text-sm">DNS verification failed</p>
            <p className="mt-1 text-sm">We couldn’t verify your DNS records. Re-do the DNS setup steps and try again.</p>
          </div>
        </div>
      </div>
    );
  }
  return null;
}

interface CustomDomainSetupProp {
  isPending: boolean;
  handlePending: (val: boolean) => void;
}

const CustomDomainSetup: FC<CustomDomainSetupProp> = ({ isPending, handlePending }) => {

  const { refetch } = useOrganisationDomain();
  const { getItem, setItem } = useLocalStorage();
  const { domainStatus, setDomainStatus } = useDomainStore();
  const form = useForm<FormType>({
    defaultValues: {
      name: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const domainInput = form.watch("name");



  const [addCustomDomain, { loading: mutationLoading }] = useMutation(ADD_CUSTOM_DOMAIN, {
    onCompleted: (data) => {
      refetch()
      toast.success(data.admin_addCustomDomain.message);
      setItem("cname", data.admin_addCustomDomain.data.cname);
      setItem("txtRecordValue", data.admin_addCustomDomain.data.txtRecordValue);
      setItem("txtRecordName", data.admin_addCustomDomain.data.txtRecordName);
      setDomainStatus("pending");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // useEffect(() => {
  //   if (mutationLoading) {
  //     handlePending(true);
  //   }
  // }, [mutationLoading, handlePending]);

  const onSubmit = async (val: FormType) => {
    await addCustomDomain({
      variables: {
        addCustomDomainInput: {
          name: val.name,
        },
      },
    });
  };

  return (
    <Form {...form}>
      <form id="domainCongfigurationForm" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-2 mb-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px]">
                  Enter your domain name (without http:// or www)
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="search"
                    className="p-4 border rounded-[5px] border-grey-200 text-black font-medium text-base h-auto "
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="rounded-[5px] px-4 py-2 bg-grey-200 flex gap-3 items-center mb-4">
          <Warning2 size={16} color="#EB6449" />
          <ul className="list-disc list-inside list text-sm font-medium text-[#000]">
            <li>Ensure your domain is active</li>
            <li>Update your DNS records (Setup details shown below)</li>
          </ul>
        </div>
        <div className="flex flex-col">
          <DomainStatus status={domainStatus} domainInput={domainInput} />
          {domainStatus === "rejected" ? (
            <Badge
              onClick={() => setDomainStatus("pending")}
              className={`h-[39px] mt-4 self-end bg-primary-blue-300 text-background px-4 rounded-[5px]`}
            >
              Retry Domain
            </Badge>
          ) : (
            <Button
              className={`h-[39px] ${domainStatus === "approved" ? "mt-4" : domainStatus === "pending" ? "mt-4" : ""} self-end bg-primary-blue-300 text-background px-4 rounded-[5px]`}
            >
              {mutationLoading ? "loading..." : domainStatus === "approved" ? "Change Domain" : "Use Domain"}
            </Button>
          )}
        </div>
        <hr className="my-6" />

        <div className="bg-grey-100 p-6 rounded-[10px]">
          <p className="font-bold text-sm text-black">DNS SETUP INSTRUCTIONS</p>
          <hr className="my-3" />
          <div className="">
            <ol className="list-decimal list-inside font-medium text-sm text-[#000] space-y-3">
              <li className="leading-[18.9px]">Log into your domain provider&apos;s dashboard</li>
              <li className="leading-[18.9px]">Navigate to DNS Management or DNS Settings</li>
              <li className="leading-[18.9px]">
                Add each required record as shown below
                <div className="bg-white py-3 px-6 flex my-3 gap-3 w-fit rounded-[5px]">
                  <div className="">
                    <p className="font-medium text-black text-xs">Type</p>
                    <p className="font-bold text-base text-[#000]">{getItem("txtRecordName")}</p>
                  </div>
                  <div className="">
                    <p className=" font-medium text-black text-xs">Name</p>
                    <p className=" font-bold text-base text-[#000]">{getItem("cname")}</p>
                  </div>
                  <div className="">
                    <p className="text-start font-medium text-black text-xs">Value</p>
                    <p className=" font-bold text-base text-[#000]">{getItem("txtRecordValue")}</p>
                  </div>
                </div>
              </li>
              <li className="leading-[18.9px]">Save your changes and wait for propagation (up to 24 hours)</li>
            </ol>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CustomDomainSetup;
