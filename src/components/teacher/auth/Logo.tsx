"use client";
import { Badge } from "@/components/ui/badge";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import Image from "next/image";
import { useState } from "react";

const MAX_WIDTH = 156;
const MAX_HEIGHT = 25;
const Logo = () => {
  const { orgInfo, isLoading } = useOrganizationInfo();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const calculateDimensions = (originalWidth: number, originalHeight: number) => {
    // Calculate scaling while maintaining aspect ratio
    const widthRatio = MAX_WIDTH / originalWidth;
    const heightRatio = MAX_HEIGHT / originalHeight;

    // Use the smaller ratio to ensure the image fits within max constraints
    const scale = Math.min(widthRatio, heightRatio);

    return {
      width: Math.round(originalWidth * scale),
      height: Math.round(originalHeight * scale),
    };
  };
  return (
    <div className="space-y-7">
      {isLoading ? null : orgInfo?.logo ? (
        <div className="flex gap-[9.26px] items-center">
          <div
            className="relative"
            style={{
              width: dimensions.width || MAX_WIDTH,
              height: dimensions.height || MAX_HEIGHT,
            }}
          >
            <Image
              src={orgInfo?.logo}
              alt="logo"
              fill
              className="object-contain"
              onLoadingComplete={(img) => {
                const constrainedDims = calculateDimensions(img.naturalWidth, img.naturalHeight);
                setDimensions(constrainedDims);
              }}
            />
          </div>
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
