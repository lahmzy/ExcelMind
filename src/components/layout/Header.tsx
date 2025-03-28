"use client";

import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import useUserInfo from "@/hooks/useUserInfo";
import Image from "next/image";
import React from "react";
import SchoolLogo from "../admin/SchoolLogo";

const Header = () => {
  const user = useUserInfo();
  const { user: data } = useCurrentUser();
  return (
    <div className="space-y-3 text-em-black">
      {/* <Image src={data?.avatarUrl || user?.avatarUrl || "/icons/dummy_logo.svg"} width={50} height={50} alt="logo" /> */}
      <SchoolLogo MAX_WIDTH={50} MAX_HEIGHT={50} />
      <article>
        <h1 className="font-bold pb-1">{user?.schoolName ?? ""}</h1>
        <p className=" text-sm">{`${user?.state ? user?.state + ", " : ""} ${user?.country ?? ""}`}</p>
      </article>
    </div>
  );
};

export default Header;
