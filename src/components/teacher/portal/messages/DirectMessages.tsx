'use client'
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { AttachSquare, Send2, EmojiHappy, More } from "iconsax-react";
import { useConversationDetails, useConversationMessages } from "@/hooks/graphql/queries/useConversations";
import { useMutation, useSubscription } from "@apollo/client";
import { DELETE_MESSAGE, MARK_ALL_AS_READ } from "@/hooks/graphql/mutations/chat/mutation";
import useUserInfo from "@/hooks/useUserInfo";
import { formatDateLabel } from "@/lib/utils";
import { MessageActions } from "@/components/shared/MessageActions";
import { Message, Participant } from "@/app/lib/chatTypes";
import { useChat } from "@/hooks/useChat";
import { useChatConnection } from "@/hooks/useChatConnection";
import { ON_MESSAGE_RECEIVED } from "@/hooks/graphql/queries/useConversations";

const DirectMessages = () => {
  const params = useParams();
  const user = useUserInfo();
  const conversationId = params?.chatId as string;

  // Chat WebSocket lifecycle
  useChatConnection();
 const input = { conversationId, limit: 20, direction: "BACKWARD" };
  // Chat logic: get messages, send messages, and subscribe
  const { messages: chatMessages, loading, error, sendMessage, refetch } = useChat(conversationId, input );

  // Delete/Read mutations
  const [deleteMessage] = useMutation(DELETE_MESSAGE);
  // const [markAllAsRead] = useMutation(MARK_ALL_AS_READ);

  // Local state for new message input
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Conversation details (e.g., participants)
  const { conversation: detailsConversation } = useConversationDetails(conversationId);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages.length]);

  // Handle send message
  const handleSend = useCallback(async (e?: React.FormEvent | React.KeyboardEvent) => {
    if (e) e.preventDefault();
    const content = messageInput.trim();
    if (!content) return;
    try {
      await sendMessage(content);
      setMessageInput('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  }, [messageInput, sendMessage]);

  // Handle delete message
  const handleDelete = async (messageId: string) => {
    try {
      await deleteMessage({ variables: { messageId } });
      refetch();
    } catch (err) {
      console.error("Delete message error:", err);
    }
  };

  // Helpers
  const isMe = (msg: Message) => msg.senderId === user?.userId;
  const chatTitle = detailsConversation?.participants?.find((item: Participant) => item?.user?.id !== user?.userId);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  // Loading/Error UI
  if (!user) return <div>Loading user...</div>;
  if (!detailsConversation) return <div>Loading conversation...</div>;

  return (
    <div className="rounded-[10px] border border-grey-200 grow">
      {/* Header */}
      <div className="bg-background py-3 px-4 flex justify-between items-center border-b border-b-grey-200 rounded-t-[10px]">
        <div className="flex gap-3 items-center ">
          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-em-black whitespace-nowrap">
              {detailsConversation?.type == 'DIRECT'
                ? `${chatTitle?.user?.firstName || 'Admin'} ${chatTitle?.user?.lastName || ''}`
                : detailsConversation?.title}
            </h2>
            <div className="flex items-center gap-2">
              <span className={`bg-success-green w-[6px] h-[6px] inline-block rounded-full`}></span>
              <span className="text-xs font-medium">Online</span>
            </div>
          </div>
        </div>
        <More className="rotate-90 transform" size={16} color="#000" />
      </div>
      {/* Messages List */}
      <main className="bg-background min-h-[634px] py-6 px-4 ">
        <div className="flex flex-col-reverse min-h-[634px] max-h-[600px] overflow-y-auto h-full px-4 py-6 pb-32 gap-2">
          <div ref={messagesEndRef} />
          {chatMessages?.map((msg: Message, index: number) => {
            const mine = isMe(msg);
            const prevMsg = chatMessages[index - 1];
            const isFirstOfGroup =
              index === 0 ||
              (prevMsg && prevMsg.senderId !== msg.senderId);

            return (
              <div key={msg.id} className={`flex items-start gap-x-3 ${mine ? "justify-end" : "justify-start"} animate-fadeInUp`}>
                <div
                  className={`max-w-[70%] flex gap-x-4 p-3 rounded-lg text-sm font-medium relative ${mine ? "bg-[#0E3147] text-background" : "bg-slate-200 text-black"} ${isFirstOfGroup ? (mine ? "rounded-tr-none" : "rounded-tl-none") : ""}`}
                >
                  {msg.content}
                  <div className="text-right">
                    <div className="relative">
                      <MessageActions user={mine} onDelete={() => handleDelete(msg.id)} />
                    </div>
                    <span className="block text-xs text-gray-500 mt-1 text-right">{formatDateLabel(msg.created_at)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      {/* Input */}
      <footer className="p-4 flex justify-between items-center border-t gap-3 border-t-grey-200">
        <div className="flex items-center w-full border border-gray-200 px-4 py-3 rounded-[10px] flex-1">
          <input
            type="text"
            value={messageInput}
            onChange={e => setMessageInput(e.target.value)}
            placeholder="Type your message"
            className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 inline-block focus:outline-none"
            onKeyDown={handleInputKeyDown}
          />
          <p className="flex items-center gap-2 ml-auto">
            <EmojiHappy size={18} color="#107FEF" />
            <AttachSquare size={18} color="#FF8A65" />
          </p>
        </div>
        <button onClick={handleSend} type="button" className="inline-flex justify-center p-3 bg-primary-blue-100  rounded-full">
          <Send2 size={24} fill="#107fef" color="#107fef" />
        </button>
      </footer>
    </div>
  );
};

export default DirectMessages;
