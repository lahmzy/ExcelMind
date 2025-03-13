import { User } from "@/hooks/graphql/queries/useCurrenUser";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { calculateDimensions } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
import React, { FC, useState } from "react";

interface SchoolProfileHeaderProps {
  user: User | null;
}

const MAX_WIDTH = 64;
const MAX_HEIGHT = 64;
const SchoolProfileHeader: FC<SchoolProfileHeaderProps> = ({ user }) => {
  const { orgInfo } = useOrganizationInfo();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  return (
    <div className="flex items-center gap-4 mb-8 border-b p-5">
      <div
        className="relative"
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

      <div>
        <h2 className="text-lg font-semibold capitalize">{user?.schoolName || "NA"}</h2>
        <p className="text-sm text-gray-600">{`${user?.country ? `${user?.state ? user.state + "," : ""} ${user?.country ?? ""}` : "NA"}`}</p>
        <a
          href={user?.domain ? `https://${user.domain}` : `mailto:${user?.email ?? ""}`}
          className="text-sm font-semibold tracking-[0%] text-blue-600 hover:underline"
        >
          {user?.domain || user?.email || "NA"}
        </a>
      </div>
    </div>
  );
};

export default SchoolProfileHeader;
