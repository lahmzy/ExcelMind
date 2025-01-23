"use client";

import { cn } from "@/lib/utils";
import useAdminAuthStore from "@/store/admin-auth-store";
import Image from "next/image";
import React from "react";

const stepList = [
  { icon: "/icons/hat.svg", title: "School info" },
  { icon: "/icons/password.svg", title: "Password" },
  { icon: "/icons/mail.svg", title: "Email confirmation" },
];
const Steps = () => {
  const {
    data: { step },
  } = useAdminAuthStore();
  return (
    <div>
      <div className="flex gap-2 items-center justify-center mb-3 ">
        {stepList.map((item, index) => (
          <div className="w-full" key={index}>
            <div className="flex w-full justify-end">
              <Image
                src={item.icon}
                alt="icon"
                width={35}
                height={27}
                className={cn(
                  "w-[35px] h-[27px] mr-[10px] opacity-0",
                  step === index && "opacity-100"
                )}
              />
            </div>

            <div
              className={cn(
                "h-[2px] w-full bg-grey-200",
                index <= step && "bg-primary-blue-200"
              )}
            ></div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <p className="font-medium text-sm text-black">{stepList[step].title}</p>
        {step === 0 && (
          <p className="font-medium text-xs text-grey-400">
            All fields should be filled
          </p>
        )}
      </div>
    </div>
  );
};

export default Steps;
