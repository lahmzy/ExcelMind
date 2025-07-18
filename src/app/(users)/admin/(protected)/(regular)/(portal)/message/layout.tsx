"use client";
import DirectMessages from "@/components/admin/messages/DirectMessages";
import MessagingIntro from "@/components/admin/messages/MessagingIntro";
import React, { useEffect, useState } from "react";
import Messages from "../../../../../../../components/admin/messages/Messages";
import { ON_MESSAGE_RECEIVED, ON_MESSAGE_RECEIVED_SUBSCRIPTION, useConversationMessages, useConversations } from "@/hooks/graphql/queries/useConversations";
import { useParams, usePathname } from "next/navigation";
import { useChatConnection } from "@/hooks/useChatConnection";
import { useSubscription } from "@apollo/client";
import useMarkMessagesAsRead from "@/hooks/useMessagesMarkAsRead";


const MessagesPageLayout = ({children}: { children: React.ReactNode }) => {
  const [filterUnread, setFilterUnread] = useState(false);
  const { conversations, refetch: refetchConversation } = useConversations({
      onlyUnread: filterUnread,
  });
 
  const params = useParams();

  const conversationId = params?.chatId as string;
  const input = { conversationId, limit: 20, direction: "BACKWARD" };
  const [StartMessaging, setStartMessing] = useState(false);
  const {
    messages,
    pageInfo,
    fetchMore,
    refetch,
    subscribeToMore,
  } = useConversationMessages(input);

    const { data: newMessage,  } = useSubscription(ON_MESSAGE_RECEIVED, {
       onData: ({ data: userMessageReceived, client }) => {
        console.log('Subscription payload:', userMessageReceived, client);
        refetchConversation();
        },
       onError: (error) => {
         console.error('Subscription error:', error);
       },
     });
 
    //  useMarkMessagesAsRead(messages, refetch)
     useEffect(()=> {
      if(newMessage?.userMessageReceived){
        refetchConversation();
      }
     }, [newMessage?.userMessageReceived])

  const handleFilter = (unread: string) => {
      setFilterUnread(unread === "unread" ? true : false);
  };

  return (
    <div className="px-10 py-6 ">
        <div className="flex gap-8">
          <Messages messages={conversations} handleFilter={handleFilter}  />
           <div style={{ flex: 1 }}>{children}</div>
        </div>
      
    </div>
  );
};

export default MessagesPageLayout;
