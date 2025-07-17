'use client'
import { TickCircle } from "iconsax-react";
import Image, { StaticImageData } from "next/image";
import React, { FC } from "react";
import ProfileMedia from "./ProfileMedia";
import SheetModal from "@/components/modal/SheetModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import Link from "next/link";
import { DELETE_CONVERSATION, MARK_ALL_AS_READ, MARK_AS_READ } from "@/hooks/graphql/mutations/chat/mutation";
import { useMutation } from "@apollo/client";
import { ConversationActions } from "@/components/shared/ConversationActions";
import { useConversations } from "@/hooks/graphql/queries/useConversations";
import useUserInfo from "@/hooks/useUserInfo";

export interface Message {
  content: string;
  createdAt: string;
  senderId: string;
}


export interface MessagesCardProps {
  id: string;
  name: string;
  messages: Message[];
  time: string;
  image: StaticImageData | string;
  status: "unread" | "read" | "toRead" | "delivered" | "deliveredRead";
  title?: string;
  unreadCount: number;
  participants?: { userId: string, user: { firstName: string, lastName: string } }[];
  type?: string
}

const MessagesCard: FC<MessagesCardProps> = ({ name, messages, time, image, status, id, title, unreadCount, type, participants }) => {
  const { conversations, loading, error, refetch } = useConversations();
  const user = useUserInfo();
  const [markAllAsRead] = useMutation(MARK_ALL_AS_READ);
  const [deleteConversation] = useMutation(DELETE_CONVERSATION)
  const chatTitle = participants?.find(participant => participant?.userId !== user?.userId)

    const handleClick = async () => {
    if (unreadCount > 0) {
      try {
        await markAllAsRead({ variables: { conversationId: String(id) } });
        refetch()
      } catch (error) {
        console.error("Failed to mark as read", error);
      }
    }
  };

  const handleDeleteConversation = async () => {
    try {
      await deleteConversation({ variables: { conversationId: String(id) } });
      refetch()
    } catch (error) {
      console.error("Failed to delete conversation", error);
    }
  };

    const messagePreview = messages.length > 0 ? messages[0].content : "No messages yet";

  return (
    <div className="flex justify-between items-baseline relative">
      <Link onClick={handleClick} href={`/admin/message/${id}`} className="flex justify-between item-center border-b border-b-grey-100 px-2 py-4 last:border-b-0">
      <div className="flex gap-3">
        <SheetModal side="right" className="lg:min-w-[441px]" content={<ProfileMedia />}>
        <Avatar>
            <AvatarImage src={`${image}`} alt={name} />
            <AvatarFallback>EM</AvatarFallback>
          </Avatar>
        </SheetModal>
        <div className="flex flex-col gap-1 min-w-[201px]">
          <div className="flex justify-between">
            <h2 className="text-sm font-bold text-em-black">{type == 'GROUP' ? title : (chatTitle?.user?.firstName || 'Admin') + ' ' + (chatTitle?.user?.lastName || ' ')}</h2>
            
          </div>
          
          <p className="text-em-black font-medium text-sm">{messagePreview}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="inline-block text-foreground font-medium text-sm whitespace-nowrap">{time}</span>
        {unreadCount > 0 ? (
          <span className="inline-flex h-4 w-4 rounded-full bg-accent-orange-200 justify-center text-xs self-end">{unreadCount}</span>
        ) : status === "deliveredRead" ? (
          <TickCircle className="self-end" size={18} color="#4BB543" />
        ) : status === "delivered" ? (
          <TickCircle className="self-end" size={18} color="#5faedf" />
        ) : (
          ""
        )}
      </div>
    </Link>
      <ConversationActions  
        onDelete={() => handleDeleteConversation()} 
          />
    </div>
    
  );
};

export default MessagesCard;
