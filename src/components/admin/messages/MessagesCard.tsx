import { TickCircle } from "iconsax-react";
import Image, { StaticImageData } from "next/image";
import React, { FC } from "react";
import ProfileMedia from "./ProfileMedia";
import SheetModal from "@/components/modal/SheetModal";

export interface MessagesCardProps {
  id: number;
  name: string;
  message: string;
  time: string;
  image: StaticImageData;
  status: "unread" | "read" | "toRead" | "delivered" | "deliveredRead";
}

const MessagesCard: FC<MessagesCardProps> = ({ name, message, time, image, status }) => {
  return (
    <div className="flex justify-between item-center border-b border-b-grey-100 px-2 py-4 last:border-b-0">
      <div className="flex gap-3">
        <SheetModal side="right" className="lg:min-w-[441px]" content={<ProfileMedia />}><Image src={image} alt="avatar" className="w-9 h-9" width={36} height={36} /></SheetModal>
        <div className="flex flex-col gap-1 min-w-[201px]">
          <h2 className="text-sm font-bold text-em-black">{name}</h2>
          <p className="text-em-black font-medium text-sm">{message}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="inline-block text-foreground font-medium text-sm whitespace-nowrap">{time}</span>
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
