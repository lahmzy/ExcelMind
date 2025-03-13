"use client";

import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { calculateDimensions } from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";

interface Props {
  MAX_WIDTH: number;
  MAX_HEIGHT: number;
}

const SchoolLogo = ({ MAX_WIDTH, MAX_HEIGHT }: Props) => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const { user } = useCurrentUser();
  const { orgInfo } = useOrganizationInfo();
  return (
    <div
      className="relative rounded-full"
      style={{
        width: dimensions.width || MAX_WIDTH,
        height: dimensions.height || MAX_HEIGHT,
      }}
    >
      <Image
        src={orgInfo?.logo || user?.avatarUrl || "/images/avatar.png"}
        alt="School Logo"
        fill
        className="object-contain"
        onLoadingComplete={(img) => {
          const constrainedDims = calculateDimensions(img.naturalWidth, img.naturalHeight, MAX_WIDTH, MAX_HEIGHT);
          setDimensions(constrainedDims);
        }}
      />
    </div>
  );
};

export default SchoolLogo;
