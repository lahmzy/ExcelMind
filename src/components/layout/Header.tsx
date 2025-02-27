"use client";

import useUserInfo from "@/hooks/useUserInfo";
import Image from "next/image";
import React from "react";

const Header = () => {
  const user = useUserInfo();
  return (
    <div className="space-y-3 text-em-black">
      <Image src={user?.avatarUrl ?? "/icons/dummy_logo.svg"} width={50} height={50} alt="logo" />

      <article>
        <h1 className="font-bold pb-1">{user?.schoolName ?? ""}</h1>
        <p className=" text-sm">{`${user?.state ? user?.state + ", " : ""} ${user?.country ?? ""}`}</p>
      </article>
    </div>
  );
};

export default Header;
