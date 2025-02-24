"use client"

import { Microphone2 } from "iconsax-react";
import { Archive, Ban, Camera, Check, Paperclip, SendHorizontal, ShieldAlert, Trash } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import annet from "../../../../../public/images/brunneteAnnet.png";
import { directMessages } from "./communicationsData";
import ControlledModal from "@/components/modal/ControlledModal";
import DeleteConversation from "./DeleteConversation";

const DirectMessages = () => {

  const [modals,setModals] = useState({
    deleteConvo: false,
    blockUser: false
  })

  const handleOpen = (modal: keyof typeof modals, state: boolean) => {
    setModals((prev) => ({
      ...prev,[modal]:state
    }))
  }

  return (
    <div className="rounded-[10px] border border-grey-200 grow">
      <header className="bg-background py-3 px-4 flex justify-between items-center border-b border-b-grey-200 rounded-t-[10px]">
        <div className="flex items-center gap-2">
          <Image src={annet} alt="dammy" />
          <h2 className="font-bold text-em-black whitespace-nowrap">Anmet Black</h2>
        </div>
        <div className="flex items center gap-4">
          <span className="inline-block p-1">
            <Check size={16} className="rounded-[4px] h-6 w-6 text-grey-400 border-grey-400 border-[0.5px]" />
          </span>
          <span className="inline-block p-1">
            <Archive size={16} className="rounded-[4px] h-6 w-6 text-grey-400 border-grey-400 border-[0.5px]" />
          </span>
          <span className="inline-block p-1">
            <Ban onClick={() => setModals((prev) => ({...prev,blockUser:true}))} size={16} className="rounded-[4px] h-6 w-6 text-grey-400 border-grey-400 border-[0.5px]" />
          </span>
          <span className="inline-block p-1">
            <ShieldAlert size={16} className="rounded-[4px] h-6 w-6 text-grey-400 border-grey-400  border-[0.5px]" />
          </span>
          <span className="inline-block p-1">
            <Trash onClick={() => setModals((prev) => ({...prev,deleteConvo:true}))} size={16} className="rounded-[4px] h-6 w-6 text-error-red border-error-red  border-[0.5px]" />
          </span>
        </div>
      </header>
      <main className="bg-background min-h-[634px] py-6 px-4">
        {directMessages.map((msg, index) => {
          const isSent = msg.sender === "them"; // Received messages
          const isFirstOfGroup = index === 0 || directMessages[index - 1].sender !== msg.sender;

          return (
            <div key={msg.id} className={`flex items-start ${isSent ? "justify-end" : "justify-start"}`}>
              {/* Show image only for received messages ("them") */}
              {isFirstOfGroup && !isSent && (
                <Image
                  src={msg.imageUrl || "/default-avatar.png"}
                  alt="User Avatar"
                  width={32}
                  height={32}
                  className="rounded-full mx-2 w-[40.25px] h-[40.25px]"
                />
              )}
              <div
                className={` text-xs bg-grey-100 rounded-full
            ${isSent ? " font-medium px-3 py-2 my-1 max-w-[334px]" : "px-3 py-2 my-1"} 
            ${isFirstOfGroup ? (isSent ? "rounded-full" : "rounded-full") : ""}
            ${!isFirstOfGroup && !isSent ? "ml-14" : ""}
          `}
              >
                {msg.text}
                <span className="block text-xs text-gray-500 mt-1 text-right">{msg.timestamp}</span>
              </div>
            </div>
          );
        })}
      </main>
      <footer className="p-4 flex justify-between items-center border-t border-t-grey-200 bg-background rounded-b-[10px]">
        <div className="flex items-center w-full border border-gray-200 px-4 py-3 rounded-full lg:max-w-[542px]">
          <p>
            <Microphone2 color="#094989" size={24} />
          </p>
          <input
            type="text"
            placeholder="Write something"
            className="ml-2 w-full bg-transparent  text-gray-600 placeholder-gray-400 inline-block focus:outline-none"
          />
          <p className="flex items-center gap-2 ml-auto">
            <Camera size={24} color="#094989" />
            <Paperclip size={24} color="#094989" />
          </p>
        </div>
        <span className="inline-flex justify-center p-3 bg-primary-blue-100  rounded-full">
          <SendHorizontal />
        </span>
      </footer>
     <ControlledModal hideCancel open={modals.deleteConvo} handleOpen={(state) => handleOpen("deleteConvo",state)} content={< DeleteConversation handleClose={() => handleOpen("deleteConvo", false)} />} />
     <ControlledModal hideCancel open={modals.blockUser} handleOpen={(state) => handleOpen("blockUser",state)} content={< DeleteConversation block handleClose={() => handleOpen("blockUser", false)} />} />
    </div>
  );
};

export default DirectMessages;
