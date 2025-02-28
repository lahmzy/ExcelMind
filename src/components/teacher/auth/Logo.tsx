"use client";
import { Badge } from "@/components/ui/badge";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import Image from "next/image";

const Logo = () => {
  const { orgInfo, isLoading } = useOrganizationInfo();
  return (
    <div className="space-y-7">
      {isLoading ? null : orgInfo?.logo ? (
        <div className="flex gap-[9.26px] items-center">
          <Image src={orgInfo?.logo} alt="logo" width={156.48} height={24} className="w-[156.48px] h-6" />
          <div className="w-[1px] h-[24.93px] bg-[#DBE5F0]"></div>
          <Image src="/studentLogo.svg" alt="logo" width={27} height={21.28} className="w-[27px] h-[21.28px]" />
        </div>
      ) : (
        <Image src="/logo.svg" alt="logo" width={231.21} height={45} className="w-[231.21px] h-[45px]" />
      )}
      <Badge className="hover:bg-primary-blue-200 bg-primary-blue-200 text-white rounded-[2px] py-[6px] px-[14px] font-medium text-sm">
        Teacher
      </Badge>
    </div>
  );
};

export default Logo;
