"use client";
import DirectMessages from "@/components/admin/messages/DirectMessages";
import MessagingIntro from "@/components/admin/messages/MessagingIntro";
import React, { useState } from "react";
import Messages from "../../../../../../../components/admin/messages/Messages";
import { Message } from "iconsax-react";

const MessagesPage = () => {
  const [StartMessaging, setStartMessing] = useState(false);
  
  return (
    <div className="px-10 py-6 rounded-[10px] border border-grey-200 grow">
      <div className="flex gap-8 justify-center items-center py-6 px-4">
         <div className="flex-col gap-3 flex items-center">
              <Message size="26" color="#bcbfca"  />
              <span className="text-grey-400 max-w-[295px] text-center"> 
                No chat selected.
                <br />
            Please select a chat from the list to continue.
          </span>
          </div>
      </div>
    </div>
  );
};

export default MessagesPage;
