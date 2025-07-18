import Communiucations from "@/components/teacher/portal/messages/Communiucations";
import DirectMessages from "@/components/teacher/portal/messages/DirectMessages";
import { Message } from "iconsax-react";
import React from "react";

const MessagePage = () => {
  return (
    <div className="px-10 py-6  grow">
      <h2 className="text-em-black font-bold text-2xl ">Messages</h2>
      <div className="border border-grey-200  flex gap-8 rounded-[10px] justify-center items-center py-6 px-4">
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

export default MessagePage;
