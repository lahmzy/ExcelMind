import { User } from "@/hooks/graphql/queries/useCurrenUser";
import Image, { StaticImageData } from "next/image";
import React, { FC } from "react";

interface SchoolProfileHeaderProps {
  user: User | null;
}

const SchoolProfileHeader: FC<SchoolProfileHeaderProps> = ({ user }) => {
  return (
    <div className="flex items-center gap-4 mb-8 border-b p-5">
      <Image src={user?.avatarUrl || "/images/avatar.png"} alt="School Logo" width={64} height={64} className="rounded-full" />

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
