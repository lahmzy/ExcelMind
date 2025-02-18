import { Search } from "lucide-react";
import Image from "next/image";
import React from "react";
import dammyNuel from "../../../../public/images/nuel.png";
import { AttachSquare,Send2,EmojiHappy, More  } from "iconsax-react";

const DirectMessages = () => {
  return (
    <div className="rounded-[10px] border border-grey-200 grow">
      <header className="bg-background py-3 px-4 flex justify-between items-center border-b border-b-grey-200 rounded-t-[10px]">
        <div className="flex gap-3 items-center w-[36px] h-[36]">
          <Image src={dammyNuel} alt="dammy" />
          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-em-black whitespace-nowrap">Dammy Nuel</h2>
            <div className="flex items-center gap-2">
              <span className={`bg-success-green w-[6px] h-[6px] inline-block rounded-full`}></span>
              <span className="text-xs font-medium">Online</span>
            </div>
          </div>
        </div>
        <More className="rotate-90 transform" size={16} color="#000" />
      </header>
      <main className="bg-grey-100 min-h-[634px] py-6 px-4 border-t border-t-grey-200"></main>
      <footer className="p-4 flex justify-between items-center">
        <div className="flex items-center w-full border border-gray-200 px-4 py-3 rounded-[10px] lg:max-w-[542px]">
          <input
            type="text"
            placeholder="Type your message"
            className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 inline-block focus:outline-none"
          />
          <p className="flex items-center gap-2 ml-auto">
            <EmojiHappy size={18} color="#107FEF" />
            <AttachSquare size={18} color="#FF8A65"/>
          </p>
        </div>
        <span className="inline-flex justify-center p-3 bg-primary-blue-100  rounded-full">
          <Send2 size={24} fill="#107fef" color="#107fef"/>
        </span>
      </footer>
    </div>
  );
};

export default DirectMessages;
