import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InfoCircle, Refresh, TickCircle, Warning2 } from "iconsax-react";
import React from "react";

function DomainStatus({ status }: { status: "pending" | "rejected" | "approved" }) {
  if (status === "pending") {
    return (
      <div className="px-4 py-3 rounded-[10px] bg-[#F8A60A26] flex items-start gap-3">
        <InfoCircle color="#F8A60A" size={20} />
        <div className="flex gap-6 items-center">
          <div className="flex-1 text=[#000]">
            <p className="font-bold text-sm">DNS verification pending</p>
            <p className="mt-1 text-sm">We are verifying your DNS records. This may take up to 24 hours.</p>
          </div>
          <Button className="rounded-[100px] py-2 px-3 h-auto shadow-none bg-white text-[#000]  text-sm">
            <Refresh color="#000" size={14} /> Test Connection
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

const CustomDomainSetup = () => {
  return (
    <div>
      <div className="space-y-2 mb-2">
        <Label className="font-medium text-base text-grey-500 leading-[21.6px]">
          Enter your domain name (without http:// or www)
        </Label>
        <Input type="search" className="p-4 border rounded-[5px] border-grey-200 text-black font-medium text-base h-auto " />
      </div>
      <div className="rounded-[5px] px-4 py-2 bg-grey-200 flex gap-3 items-center mb-4">
        <Warning2 size={16} color="#EB6449" />
        <ul className="list-disc list-inside list text-sm font-medium text-[#000]">
          <li>Ensure your domain is active</li>
          <li>Update your DNS records (Setup details shown below)</li>
        </ul>
      </div>
      <div className="">
        <DomainStatus status="rejected" />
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
                  <p className="font-bold text-base text-[#000]">A</p>
                </div>
                <div className="">
                  <p className=" font-medium text-black text-xs">Name</p>
                  <p className=" font-bold text-base text-[#000]">A</p>
                </div>
                <div className="">
                  <p className="text-start font-medium text-black text-xs">Value</p>
                  <p className=" font-bold text-base text-[#000]">proxy.excelmind.com</p>
                </div>
              </div>
            </li>
            <li className="leading-[18.9px]">Save your changes and wait for propagation (up to 24 hours)</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default CustomDomainSetup;
