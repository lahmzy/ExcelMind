import { SCHOOL_SETUP_STEPS } from "@/lib/data";
import Image from "next/image";
import React from "react";

function StepTracker({ step }: { step: string }) {
  return (
    <section className="space-y-4 w-full">
      <div className="rounded-lg bg-white p-3 lg:p-6 shadow-sm lg:shadow-md space-y-8">
        <div className="grid grid-cols-6">
          <Image
            src="/icons/dummy_logo.svg"
            alt="Profile"
            width={50}
            height={50}
            className=""
          />

          <div className="w-full col-span-5">
            <h3 className="text-base font-medium">School Setup</h3>

            <div className="flex justify-between gap-5 pt-2 items-center w-full">
              <div className="relative h-2 w-full rounded-full bg-gray-200">
                <div
                  className="absolute h-full rounded-full bg-green-500"
                  style={{ width: `80%` }}
                ></div>
              </div>

              <p className="text-xs text-gray-500 whitespace-nowrap">80%</p>
            </div>
          </div>
        </div>

        <hr className="h-[1.2px] bg-[#DBE5F0]" />

        <ul className="mt-4 space-y-6 text-gray-700">
          {SCHOOL_SETUP_STEPS.map((item, index) => (
            <li key={index} className="flex items-center space-x-2">
              {item.complete ? (
                <Image
                  src={"/icons/check-circle.svg"}
                  alt="Check Icon"
                  width={20}
                  height={20}
                  className={`${
                    item.complete ? "text-green-500" : "text-gray-500"
                  }`}
                />
              ) : (
                <div className="h-5 w-5 border-[1.5px] border-[#CDDBEA] rounded-full"></div>
              )}

              <span
                className={`${
                  item.complete ? "text-[#302F37]" : "text-[#8999A9]"
                }
                  ${item.id === Number(step) && "font-bold !text-[#302F37]"} `}
              >
                {item.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default StepTracker;
