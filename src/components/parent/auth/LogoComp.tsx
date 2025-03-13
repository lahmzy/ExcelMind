import Image from "next/image";
import React from "react";

const LogoComp = () => {
  return (
    <div className="flex justify-center items-center gap-4 ">
      <Image alt="organization logo" src={""} width={49} height={49} className="size-[49px] " />
      <h1 className="font-bold text-[32px] text-white tracking-[0%]">Edulyn COllege</h1>
    </div>
  );
};

export default LogoComp;
