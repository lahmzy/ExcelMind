import { Badge } from "@/components/ui/badge";
import useOrganisationBank from "@/hooks/graphql/queries/admin/useOrganisationBank";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const NoteIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.6667 4H9.33333C7.86057 4 6.66667 5.19391 6.66667 6.66667V25.3333C6.66667 26.8061 7.86057 28 9.33333 28H22.6667C24.1394 28 25.3333 26.8061 25.3333 25.3333V6.66667C25.3333 5.19391 24.1394 4 22.6667 4Z"
      stroke="#CBD5E1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 10.6667H20M12 16H20M12 21.3333H16"
      stroke="#CBD5E1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BankInfo = () => {
  const { bankInfo } = useOrganisationBank();

  return (
    <div>
      <div className="flex justify-between items-center">
        <h2 className="font-bold tracking-[0%] text-sm text-black">Added account</h2>
        {bankInfo && bankInfo?.length > 0 && bankInfo[0].isActive && (
          <Badge className="h-auto rounded-[100px] py-2 px-3 flex items-center justify-center gap-[10px] bg-[#4BB54333] text-success-green">
            <Check size={16} color="#4BB543" />
            Active
          </Badge>
        )}
      </div>

      <hr className="mb-4 mt-2" />

      {bankInfo && bankInfo?.length > 0 ? (
        <div className="">
          <div className="p-4 rounded-[10px] border border-grey-200 flex justify-between items-center">
            <div className="flex gap-4 items-center">
              <div className="w-14 h-[60.18px]">
                <Image
                  src={bankInfo?.[0].bankLogoUrl ?? "/images/placeholder-bank.png"}
                  alt="bank logo"
                  width={56}
                  height={60.18}
                  className="max-w-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-lg text-black">{bankInfo?.[0].bankName ?? ""}</p>
                <p className="text-black font-medium text-base">{bankInfo?.[0].accountNumber ?? ""}</p>
                <p>{bankInfo?.[0].accountName ?? ""}</p>
              </div>
            </div>
            <Link
              className="px-4 py-[10px] bg-white rounded-[5px] border border-grey-200 block font-medium text-custom-blue"
              href="/admin/academic/settings/bank-account"
            >
              Change bank
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <NoteIcon />
          <p className="text-gray-400 text-sm">No account added yet</p>
          <Link
            href="/admin/academic/settings/bank-account"
            className="bg-custom-blue text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#073968] transition-colors"
          >
            Add bank account
          </Link>
        </div>
      )}
    </div>
  );
};

export default BankInfo;
