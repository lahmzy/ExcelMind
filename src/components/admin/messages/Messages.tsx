import { Button } from "@/components/ui/button";
import { Add } from "iconsax-react";
import React, { useState } from "react";
import MessageSearch from "./MessageSearch";
import MessagesCard from "./MessagesCard";
import { messages } from "./messagesData";
import ControlledModal from "@/components/modal/ControlledModal";
import ForwardTo from "./ForwardTo";


const Messages = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | "unread">("all");

  return (
    <div className="border-grey-200 p-6 w-[420px] rounded-[10px] border self-start">
      <header className="flex flex-col gap-4">
        <div className="justify-between items-center flex">
          <h2 className="text-em-black font-bold text-lg">Messages</h2>
          <ControlledModal content={<ForwardTo /> }>
          
          <Button className="h-[39px] bg-[#094989] ml-auto justify-end px-4 text-background text-sm font-bold flex items-center gap-2">
            <Add className="h-9 w-9" size={16} color="#ffffff" />
            <span className="inline-block">Add new</span>
          </Button>
         
          </ControlledModal>
        </div>
        <MessageSearch />
      </header>
      <section>
        <div className="border-grey-200 p-[2px] mt-6 mb-3 bg-gray-50 flex gap items-center rounded-full max-w-[110px]">
          <Button
            onClick={() => setActiveFilter("all")}
            className={`${activeFilter === "all" ? "bg-primary-blue-300 text-background px-3 py-1" : "text-grey-400"}  rounded-full font-medium text-xs h-7`}
            variant="ghost"
          >
            All
          </Button>
          <Button
            onClick={() => setActiveFilter("unread")}
            className={`${activeFilter === "unread" ? "bg-primary-blue-300 text-background rounded-full px-3 py-1" : "text-grey-400"}  rounded-full h-7 font-medium text-xs tracking-tighter`}
            variant="ghost"
          >
            Unread
          </Button>
        </div>
        <main className="bg-background flex flex-col max-h-[600px] default-scroll overflow-y-scroll">
          {messages.map((item) => (
            <MessagesCard key={item.id} {...item} />
          ))}
        </main>
      </section>
    </div>
  );
};

export default Messages;
