'use client'
import { Button } from "@/components/ui/button";
import { Add, Message, Message2 } from "iconsax-react";
import { useMutation } from "@apollo/client";
import React, { useState } from "react";
import MessageSearch from "./MessageSearch";
import MessagesCard from "./MessagesCard";
// import { messages } from "./messagesData";
import ControlledModal from "@/components/modal/ControlledModal";
import ForwardTo from "./ForwardTo";
import { ForwardToProps } from "./ForwardToCard";
import { StaticImageData } from "next/image";
import BroadcastMessage from "./BroadcastMessage";
import { CREATE_CONVERSATION, SEND_MESSAGE } from "@/hooks/graphql/mutations/chat/mutation";
import { useRouter } from "next/navigation";
import { Message as ChatMessageType } from "@/app/lib/chatTypes";

// Types
interface SelectedUser {
  id: string;
  label: string;
  avatar?: string | StaticImageData;
}

interface BroadcastMessageType {
  message: string;
  attachment?: File | null;
  selectedUser: SelectedUser[];
}

interface CommunicationsProps {
  messages: ChatMessageType[];
  handleFilter: (filter: "all" | "unread") => void;
}


const Messages: React.FC<CommunicationsProps> = ({ messages, handleFilter }) => {
  const [activeFilter, setActiveFilter] = useState<"all" | "unread">("all");
  const [selectedUser, setSelectedUser] = useState<{ id: string; label: string; avatar?: string | StaticImageData }[]>([]);
  const [openBroadcast, setOpenBroadcast] = useState(false)
  const [openStartChat, setOpenStartChat] = useState(false)
  const [broadcastMessage, setBroadcastMessage] = useState<BroadcastMessageType>()
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [createConversation, { data, loading, error }] = useMutation(CREATE_CONVERSATION);
  const [sendMessage, { loading: sending }] = useMutation(SEND_MESSAGE);

  const router = useRouter();

  const handleChat = async () => {
    if (selectedUser?.length > 1) {
        setOpenBroadcast(true)
        return;
    }

  try{
      const {data: {createConversation: conversation}} = await createConversation({
        variables: { 
        input: { 
          type: 'DIRECT',
          participantIds: selectedUser.map(user => user?.id)
        }
         },
      });
      if (conversation?.error == null) {
        router.push(`/admin/message/${conversation.conversation.id}`);
        handleClose()
      }
    } catch (err) {
      console.log(error, 'error')
    }
  }

  const handleGetMessage = ({ message, attachment }: { message: string; attachment: File | null }) => {
        setBroadcastMessage({ message, attachment, selectedUser })
  }


  const handleSendMessage = async () => {
      try{
      const {data: {createConversation: conversation}} = await createConversation({
        variables: { 
        input: { 
          type: 'GROUP',
          participantIds: broadcastMessage?.selectedUser.map(user => user?.id)
        }
         },
      });
      if (conversation?.error == null) {
      await sendMessage({
        variables: {
          input: {
            conversationId: conversation.conversation.id,
            content: broadcastMessage?.message,
          }
        }
      });
      router.push(`/admin/message/${conversation.conversation.id}`);
       setOpenBroadcast(false)
       handleClose()
      }
    } catch (err) {
      console.log(error, 'error')
    }
  }

  const handleClose = () => {
    setOpenStartChat(false)
    setOpenBroadcast(false)
    setSelectedUser([])
  } 

  const handleActiveFilter = (filter: "all" | "unread") => {
    handleFilter(filter);
    setActiveFilter(filter)
  }

  
  return (
    <div className="border-grey-200 p-6 w-[420px] rounded-[10px] border self-start">
      <div className="flex flex-col gap-4">
        <div className="justify-between items-center flex">
          <h2 className="text-em-black font-bold text-lg">Messages</h2>
          <Button type="button" onClick={() => setOpenStartChat(true)} className="h-[39px] bg-[#094989] ml-auto justify-end px-4 text-background text-sm font-bold flex items-center gap-2">
            <Add className="h-9 w-9" size={16} color="#ffffff" />
            <span className="inline-block">Start new chat</span>
          </Button>
          <ControlledModal 
            handleOpen={handleClose}
            showFooter 
            showAction 
            actionLabel="Start Chat"
            onAction={handleChat}  
            loading={loading}
            open={openStartChat}
            content={<ForwardTo selectedUser={selectedUser} setSelectedUser={setSelectedUser} /> } />
          
        </div>
        <MessageSearch />
      </div>
      <div>
        <div className="border-grey-200 p-[2px] mt-6 mb-3 bg-gray-50 flex gap items-center rounded-full max-w-[110px]">
          <Button
            onClick={() => handleActiveFilter("all")}
            className={`${activeFilter === "all" ? "bg-primary-blue-300 text-background px-3 py-1" : "text-grey-400"}  rounded-full font-medium text-xs h-7`}
            variant="ghost"
          >
            All
          </Button>
         
          <Button
            onClick={() => handleActiveFilter('unread')}
            className={`${activeFilter === "unread" ? "bg-primary-blue-300 text-background rounded-full px-3 py-1" : "text-grey-400"}  rounded-full h-7 font-medium text-xs tracking-tighter`}
            variant="ghost"
          >
            Unread
          </Button>
        </div>
        <main className="bg-background flex flex-col max-h-[600px] default-scroll overflow-y-scroll">
          {messages?.length == 0 && (
            <div className="flex-col gap-3 flex items-center">
                <Message size="26" color="#bcbfca"  />
                <p className="text-grey-400 max-w-[295px] text-center">No messages here.</p>
            </div>
          )}
          {messages.map((item) => (
            <MessagesCard key={item.id} {...item} />
          ))}
        </main>

        <ControlledModal 
            open={openBroadcast}
            handleOpen={setOpenBroadcast}
            showFooter 
            showAction 
            actionLabel="Send Message" 
            onAction={handleSendMessage} 
            content={<BroadcastMessage onSend={handleGetMessage} selectedUsers={selectedUser} />} 
        />
          
      </div>
    </div>
  );
};

export default Messages;
