import BankForm from "@/components/admin/academic/settings/bank/BankForm";
import { ArrowLeft } from "iconsax-react";
import Link from "next/link";

const page = () => {
  return (
    <div className="container">
      <div className="flex mb-4 justify-between px-2">
        <div className="flex-center gap-5">
          <Link
            href="/admin/academic/settings"
            className="bg-white rounded-[50%] h-10 lg:h-12 w-10 lg:w-12 flex-center border border-gray-200"
          >
            <ArrowLeft className="w-4 lg:w-6" color="#292D32" />
          </Link>

          <span className="hidden text-lg text-black lg:block font-bold">Add Bank Account</span>
        </div>
      </div>
      <div className="">
        <BankForm />
      </div>
    </div>
  );
};

export default page;
