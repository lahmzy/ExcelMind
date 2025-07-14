'use client'

import { TickCircle } from "iconsax-react";
import { StaticImageData } from "next/image";
import React, { FC } from "react";
import { useMessageStore } from "@/store/message-store";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DELETE_CONVERSATION, MARK_ALL_AS_READ } from "@/hooks/graphql/mutations/chat/mutation";
import { useMutation } from "@apollo/client";
import { ConversationActions } from "@/components/shared/ConversationActions";
import { useConversations } from "@/hooks/graphql/queries/useConversations";
import useUserInfo from "@/hooks/useUserInfo";

// Define types for messages and conversation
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
  title: string;
  status: "unread" | "read" | "toRead" | "delivered" | "deliveredRead";
  unreadCount: number;
  participants?: { userId: string, user: { firstName: string, lastName: string } }[];
  type?: string
}

const MessagesCard: FC<MessagesCardProps> = ({ name, messages, time, image, status, id, title, unreadCount, participants, type }) => {
  const { toggleSelectedId, selectedIds } = useMessageStore();
  const { conversations, loading, error, refetch } = useConversations();
  const user = useUserInfo();
  const [markAllAsRead] = useMutation(MARK_ALL_AS_READ);
  const [deleteConversation] = useMutation(DELETE_CONVERSATION);

  const chatTitle = participants?.find(participant => participant.userId !== user?.userId);

  // Handle the conversation click to mark messages as read
  const handleClick = async () => {
    if (unreadCount > 0) {
      try {
        await markAllAsRead({ variables: { conversationId: String(id) } });
        refetch();
      } catch (error) {
        console.error("Failed to mark as read", error);
      }
    }
  };

  // Handle delete conversation
  const handleDeleteConversation = async () => {
    try {
      await deleteConversation({ variables: { conversationId: String(id) } });
      refetch();
    } catch (error) {
      console.error("Failed to delete conversation", error);
    }
  };

  const isChecked = selectedIds.includes(id);

  // Ensure message is not empty before accessing the first message's content
  const messagePreview = messages.length > 0 ? messages[0].content : "No messages yet";

  return (
    <div className="flex justify-between items-baseline relative">
      <Link onClick={handleClick} href={`/teacher/messages/${id}`} className={`flex justify-between ${isChecked ? "bg-grey-300" : ""} item-center border-b border-b-grey-300 px-2 py-4 last:border-b-0 rounded-t-sm`}>
        <div className="flex gap-3 items-center">
          <input onChange={() => toggleSelectedId(id)} id={id} checked={isChecked} className="inline-block rounded-[4px] checked:bg-green-500 cursor-pointer w-4 h-4 bg-transparent border border-grey-300" type="checkbox" />
          <Avatar>
            <AvatarImage src={`${image}`} alt={name} />
            <AvatarFallback>EM</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1 min-w-[201px]">
            <h2 className="text-sm font-bold text-em-black">{type == 'GROUP' ? title : (chatTitle?.user?.firstName || 'Admin') + ' ' + (chatTitle?.user?.lastName || ' ')}</h2>
            <p className="text-em-black font-medium text-sm">{messagePreview}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className={`inline-block ${status === "unread" ? "text-foreground" : "text-grey-400"} text-foreground font-medium text-sm whitespace-nowrap`}>{time}</span>
          {unreadCount > 0 ? (
            <span className="inline-flex h-4 w-4 rounded-full bg-accent-orange-200 justify-center text-xs self-end">{unreadCount}</span>
          ) : status === "deliveredRead" ? (
            <TickCircle className="self-end" size={18} color="#4BB543" />
          ) : status === "delivered" ? (
            <TickCircle className="self-end" size={18} color="#5faedf" />
          ) : null}
        </div>
      </Link>

      <ConversationActions onDelete={handleDeleteConversation} />
    </div>
  );
};

export default MessagesCard;
