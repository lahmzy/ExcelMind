"use client";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { ACCESS_TOKEN_KEYWORD, EXCELMIND_USER, ORG_ID, USERTYPE_TOKEN_KEYWORD } from "@/lib/constant";
import { deleteCookie } from "cookies-next";
import { ArrowDown2 } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const UserPopover = () => {
  const router = useRouter();
  return (
    <Popover>
      <PopoverTrigger className="text-start">
        <div className="relative flex items-center  gap-4 rounded-[100px] bg-white border border-grey-200 py-[6px] px-4 cursor-pointer">
          <div className="">
            <p className="text-[10px] font-bold tracking-[0%] text-[#000]">Glory Ojurongbe</p>
            <p className="text-[10px] text-[#B0AFB6] tracking-[0%]">Staff</p>
          </div>
          <div className="flex gap-2 items-center ">
            <div className="size-7 flex items-center justify-center rounded-full">
              <Image src="/images/user.png" alt="profile image" className="size-7 rounded-full" width={28} height={28} />
            </div>
            <ArrowDown2 size={12} color="#000" />
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="flex flex-col items-center justify-center space-y-1 mb-2">
          <Image src="/images/user.png" alt="profile image" className="size-[58px] rounded-full" width={58} height={58} />
          <div className="text-center">
            <p className="text-sm font-medium mb-1 tracking-[0%] text-[#000]">Glory Ojurongbe</p>
            <p className="text-sm text-grey-500 tracking-[0%]">Staff</p>
          </div>
        </div>
        <Separator />
        <div className="space-y-4 py-2">
          <Link href="/teacher/dashboard" className="block text-sm font-normal text-grey-500 tracking-[0%]">
            Profile
          </Link>
          <Link href="/teacher/dashboard" className="block text-sm font-normal text-grey-500 tracking-[0%]">
            Settings
          </Link>
        </div>
        <Separator />
        <Button
          onClick={() => {
            deleteCookie(EXCELMIND_USER);
            deleteCookie(USERTYPE_TOKEN_KEYWORD);
            deleteCookie(ACCESS_TOKEN_KEYWORD);
            deleteCookie(ORG_ID);

            router.refresh();
          }}
          variant="link"
          className="p-0 h-auto text-sm font-normal text-grey-500 tracking-[0%] my-2"
        >
          Logout
        </Button>
      </PopoverContent>
    </Popover>
  );
};

export default UserPopover;
