"use client";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

const PaymentCard = ({
  term,
  grade,
  amount,
  dueDate,
  isPaid = false,
}: {
  term: string;
  grade: string;
  amount: number;
  dueDate?: string;
  isPaid?: boolean;
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm w-[300px]">
      <div className="flex flex-col gap-2 items-center w-full">
        <h3 className="text-lg font-medium">{term}</h3>
        <p className="text-gray-600">{grade}</p>
        <div className="mt-2">
          <p className="text-[32px] font-semibold text-[#2F327D]">₦{amount.toLocaleString()}</p>
        </div>
        {isPaid ? (
          <div className="mt-2">
            <span className="bg-[#E7F6EC] text-[#12B76A] px-3 py-1 rounded-full text-sm">Payment Done</span>
          </div>
        ) : (
          <div className="mt-2 text-sm text-[#DB4A35] flex items-center gap-2 bg-[#FCE8E3] px-3 py-1 rounded-full">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M8 3.99998V8.66665M8 11.4666V11.5333M14.6667 8C14.6667 11.6819 11.6819 14.6667 8 14.6667C4.3181 14.6667 1.33334 11.6819 1.33334 8C1.33334 4.3181 4.3181 1.33331 8 1.33331C11.6819 1.33331 14.6667 4.3181 14.6667 8Z"
                stroke="#DB4A35"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Due Date : {dueDate}
          </div>
        )}
        {isPaid ? (
          <Button className="mt-4 !bg-white w-full text-[#3d3d3d] border border-[#3d3d3d] rounded-[7px]">
            <div className="flex items-center justify-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M17.5 12.5V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V12.5M5.83333 8.33333L10 12.5M10 12.5L14.1667 8.33333M10 12.5V2.5"
                  stroke="#344054"
                  strokeWidth="1.67"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Get PDF Receipt
            </div>
          </Button>
        ) : (
          <Button className="mt-4 !bg-[#2970FF] w-full text-white rounded-[7px]">Pay now</Button>
        )}
      </div>
    </div>
  );
};

const Page = () => {
  const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
    const pathParts = pathname
      .split("/")
      .filter((part) => part)
      .filter((item) => item !== "student");
    return pathParts.map((part, index) => {
      const path = `/student/${pathParts.slice(0, index + 1).join("/")}`;
      return {
        label: part.charAt(0).toUpperCase() + part.slice(1),
        path,
        isActive: index === pathParts.length - 1,
      };
    });
  };

  const pathname = usePathname();
  const breadcrumbs = generateBreadcrumbs(pathname);
  return (
    <section className="flex flex-col gap-[30px]">
      <header className="flex flex-col gap-1 justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {breadcrumbs.map((item) => (
              <React.Fragment key={item.path}>
                {item.isActive ? (
                  <h1 className="text-black">{item.label}</h1>
                ) : (
                  <>
                    <Link href={item.path} className="text-gray-400 hover:text-gray-600">
                      <h1>{item.label}</h1>
                    </Link>
                    <ChevronRight className="h-5 w-4 font-bold" />
                  </>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-bold text-2xl text-black tracking-[0%]">Make Payments</h1>
          <p className="text-base text-grey-500 tracking-grey-500">
            Ready to make payments? Choose the payment you would like to make now
          </p>
        </div>
      </header>

      <main className="flex gap-6 flex-col">
        <div className="payment-container flex gap-6 flex-wrap">
          <PaymentCard term="First Term" grade="Grade 3D" amount={113497} dueDate="2-10-2024" />
          <PaymentCard term="Second Term" grade="Grade 3D" amount={94320} dueDate="7-1-2025" />
          <PaymentCard term="Third Term" grade="Grade 3D" amount={201860} isPaid={true} />
        </div>
      </main>
    </section>
  );
};

export default Page;
