import { Button } from "@/components/ui/button";
import { Add, Message } from "iconsax-react";
import React, { FC } from "react";

interface StartMessagingProps {
  handleClick: () => void;
}

const MessagingIntro: FC<StartMessagingProps> = ({ handleClick }) => {
  return (
    <div className="flex flex-col gap-16 p-6 w-[403px] h-[342px] border border-grey-200 rounded-[10px]">
      <h2 className="text-em-black font-bold text-lg self-start">Messages</h2>
      <main className="flex-col gap-3 flex items-center">
        <Message size="26" color="#bcbfca"  />
        <p className="text-grey-400 max-w-[295px] text-center">Direct messaging channel for collaborating and sharing updates.</p>
        <Button onClick={handleClick} className="h-[39px] bg-[#094989] px-4 text-background text-sm font-bold flex items-center gap-2">
          <Add className="h-9 w-9" size={18} color="#ffffff" />
          <span className="inline-block">Start Messaging</span>
        </Button>
      </main>
    </div>
  );
};

export default MessagingIntro;
