import Communiucations from "@/components/teacher/portal/messages/Communiucations";
import DirectMessages from "@/components/teacher/portal/messages/DirectMessages";
import React from "react";

const MessagePage = () => {
  return (
    <section className="py-6 flex flex-col gap-6">
      <h2 className="text-em-black font-bold text-2xl ">Messages</h2>
      <div className="flex gap-8">
        <Communiucations />
        <DirectMessages />
      </div>
    </section>
  );
};

export default MessagePage;
