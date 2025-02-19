import Image from "next/image";
import React from "react";
import dammyNuel from "../../../../public/images/nuel.png";
import ProfileDescription from "./ProfileDescription";
import SharedFiles from "./SharedFiles";
import { sharedFiles } from "./messagesData";
import SharedLinks from "./SharedLinks";
import { sharedLink } from "./messagesData";

const description = [
  { name: "Daniel Paul", class: "JSS1 - GOLD" },
  { name: "Tami Paul", class: "JSS1 - SILVER" }
]

const ProfileMedia = () => {
  return (
    <div>
      <header className="flex flex-col gap-4">
        <h2 className="text-foreground font-bold text-lg">Profile</h2>
        <div className="flex flex-col gap-2 self-center items-center">
          <Image src={dammyNuel} alt="avatar" width={48} height={48} />
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2">
              <span className={`bg-success-green w-[6px] h-[6px] inline-block rounded-full`}></span>
              <span className="text-xs font-medium">Online</span>
            </div>
            <h3 className="font-bold text-em-black text-sm">Dammy Nuel</h3>
          </div>
        </div>
        <ProfileDescription role="parent" description={description} />
      </header>
      <main>
       <h2 className="text-foreground font-bold text-sm mt-4 mb-3">Shared Files</h2>
       <div  className="flex flex-col gap-2">
        {sharedFiles.map((item,index) => (
          <SharedFiles key={index} {...item} />
        ))}
       </div>
      </main>
      <footer>
        <h2 className="text-foreground font-bold text-sm mt-4 mb-3">SharedLinks</h2>
        <div  className="flex flex-col gap-2">
        {sharedLink.map((item,index) => (
          <SharedLinks key={index} {...item} />
        ))}
       </div>
      </footer>
    </div>
  );
};

export default ProfileMedia;
