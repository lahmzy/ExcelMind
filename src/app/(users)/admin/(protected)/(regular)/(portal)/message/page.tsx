"use client";

import DirectMessages from "@/components/admin/messages/DirectMessages";
import MessagingIntro from "@/components/admin/messages/MessagingIntro";
import React, { useState } from "react";
import Messages from "../../../../../../../components/admin/messages/Messages";

const MessagesPage = () => {
  const [StartMessaging, setStartMessing] = useState(false);

  const handleClick = () => {
    setStartMessing(true);
  };
  return (
    <section className="px-10 py-6">
      {StartMessaging ? (
        <div className="flex gap-8">
          <Messages />
          <DirectMessages />
        </div>
      ) : (
        <MessagingIntro handleClick={handleClick} />
      )}
    </section>
  );
};

export default MessagesPage;
