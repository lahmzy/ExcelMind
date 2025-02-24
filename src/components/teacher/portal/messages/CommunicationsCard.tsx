import { TickCircle } from "iconsax-react";
import Image, { StaticImageData } from "next/image";
import React, { FC } from "react";
import { useMessageStore } from "@/store/message-store";

export interface MessagesCardProps {
  id: string;
  name: string;
  message: string;
  time: string;
  image: StaticImageData;
  status: "unread" | "read" | "toRead" | "delivered" | "deliveredRead";
}

const MessagesCard: FC<MessagesCardProps> = ({ name, message, time, image, status,id }) => {
  const {toggleSelectedId,selectedIds} = useMessageStore()

  const isChecked = selectedIds.includes(id)
  return (
    <div className={`flex justify-between ${isChecked ? "bg-grey-300" : ""} item-center border-b border-b-grey-300 px-2 py-4 last:border-b-0 rounded-t-sm`}>
      <div className="flex gap-3 items-center">
      <input  onChange={() => toggleSelectedId(id)}  id={id}    checked={isChecked} className={`inline-block ${isChecked ? "" : ""} rounded-[4px] checked:bg-green-500 cursor-pointer w-4 h-4 bg-transparent border border-grey-300`} type="checkbox" />
      <Image src={image} alt="avatar" className="w-9 h-9" width={36} height={36} />
        <div className="flex flex-col gap-1 min-w-[201px]">
          <h2 className="text-sm font-bold text-em-black">{name}</h2>
          <p className="text-em-black font-medium text-sm">{message}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className={`inline-block ${status === "unread" ? "text-foreground" : "text-grey-400"} text-foreground font-medium text-sm whitespace-nowrap`}>{time}</span>
        {status === "unread" ? (
          <span className="inline-flex h-4 w-4 rounded-full bg-accent-orange-200 justify-center text-xs self-end">2</span>
        ) : status === "deliveredRead" ? (
          <TickCircle className="self-end" size={18} color="#4BB543" />
        ) : status === "delivered" ? (
          <TickCircle className="self-end" size={18} color="#5faedf" />
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default MessagesCard;
