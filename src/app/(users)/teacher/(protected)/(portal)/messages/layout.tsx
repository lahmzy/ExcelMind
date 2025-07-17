"use client";
import DirectMessages from "@/components/admin/messages/DirectMessages";
import MessagingIntro from "@/components/admin/messages/MessagingIntro";
import React, { useEffect, useState } from "react";
import { ON_MESSAGE_RECEIVED, useConversationMessages, useConversations } from "@/hooks/graphql/queries/useConversations";
import { useParams, usePathname, useSearchParams } from "next/navigation"; // Added useSearchParams to fetch query params
import Communiucations from "@/components/teacher/portal/messages/Communiucations";
import { useChatConnection } from "@/hooks/useChatConnection";
import { ON_MESSAGE_RECEIVED_SUBSCRIPTION } from "@/hooks/graphql/queries/useConversations"; // Assuming you have this constant for subscriptions
import { useSubscription } from "@apollo/client";

const MessagesPageLayout = ({ children }: { children: React.ReactNode }) => {
  const [filterUnread, setFilterUnread] = useState(false);
  const { conversations, refetch: refetchConversation } = useConversations({
    onlyUnread: filterUnread,
  });
    const params = useParams();
    const conversationId = params?.chatId as string;
    const [receivedMessages, setReceivedMessages] = useState([]);

  const input = { conversationId, limit: 20, direction: "BACKWARD" };
  const {
    messages ,
    loading,
    error,
    pageInfo,
    fetchMore,
    refetch,
    subscribeToMore,
  } = useConversationMessages(input);

     const { data: newMessage} = useSubscription(ON_MESSAGE_RECEIVED, {
          onData: ({ data: userMessageReceived, client }) => {
        refetchConversation();
        refetch()
        },
        onError: (error) => {
          console.error('Subscription error:', error);
        },
      });
  
      useEffect(()=> {
          if(newMessage?.userMessageReceived){
            refetchConversation();
            refetch()
          }
         }, [newMessage?.userMessageReceived])

    const handleFilter = (unread: string) => {
      setFilterUnread(unread === "unread");
    };

  return (
    <div className="px-10 py-6">
      <div className="flex gap-8">
        <Communiucations messages={conversations} handleFilter={handleFilter} />
        <div style={{ flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default MessagesPageLayout;
