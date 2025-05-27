"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useUserInfo from "@/hooks/useUserInfo";
import { useVirtualClass } from "@/provider/VirtualClassProvider";
import AgoraChat, { type AgoraChat as AgoraChatType } from "agora-chat";
import { Send } from "iconsax-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

interface Props {
  roomId: string;
  userId: string;
  authToken: string;
}

const ChatRoom = ({ roomId, userId, authToken }: Props) => {
  const [token, setToken] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  const { chatClient, handleSendChatMessage, logs } = useVirtualClass();

  const user = useUserInfo();

  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID;
  // get user temp and app temp from dashboard
  const userTemp =
    "007eJxTYDA/sqjK9Jni6ZcOS9cYNhmoy00XXPP48twQjge/K7VY/iYqMCQbmlmYGllaGBoYG5sYGRokpSUZJyWmGhsZm6UYm6ea1zrqZzQEMjJEB4gzMTKwMjACIYivwpBmZJFsZGppoGuUZm6ua2iYZqCbaGJpomtimJiUbGFhkmqeaAEA7LUlDQ==";

  const appTemp =
    "007eJxTYGDJq1fd28Ts6v63adEH9RZDB4aXb+ecXCguNoFruUXX7ccKDMmGZhamRpYWhgbGxiZGhgZJaUnGSYmpxkbGZinG5qnm0xz1MxoCGRkcNn1lYmRgZWBkYGIA8RkYACCXHEU=";

  console.log("current client", chatClient);

  const handleLogin = () => {
    const options = {
      roomId: roomId,
      message: "reason",
    };

    chatClient?.open({
      user: userId,
      // Use agoraToken for v1.2.1 and earlier, but accessToken for 1.2.2 and later.
      accessToken: authToken,
    });

    if (userId) {
      chatClient?.joinChatRoom(options).then((res: any) => console.log({ login: res }));
      setIsLoggedIn(true);
    } else {
      console.log("Please enter userId and token");
    }
  };

  const handleLogout = () => {
    chatClient?.close();
    setIsLoggedIn(false);
    // setUserId("");
    setToken("");
  };

  const handleGetRoomMembers = () => {
    const options = {
      pageNum: 1,
      pageSize: 1000,
      groupId: roomId,
    };
    chatClient?.listGroupMembers(options).then((res: any) => console.log(res));
  };

  function updateUserChatInfo() {
    const options = {
      nickname: `${user?.firstName || ""} ${user?.lastName || ""}`,
      avatarurl: user?.avatarUrl || "",
      mail: user?.email,
    };
    chatClient?.updateUserInfo(options).then((res: any) => {
      console.log(res);
    });
  }

  function muteChatUser(userName: string) {
    const options = {
      chatRoomId: roomId, // The ID of the chat room
      username: userName, // The username of the muted user
      muteDuration: -1, //permanently
    };
    chatClient?.muteChatRoomMember(options).then((res: any) => console.log(res));
  }

  function unMuteChatUser(userName: string) {
    const options = {
      chatRoomId: roomId, // The ID of the chat room
      username: userName, // The username of the muted user
    };
    chatClient?.unmuteChatRoomMember(options).then((res: any) => console.log(res));
  }

  function disableChat() {
    const options = {
      chatRoomId: roomId,
    };
    chatClient?.disableSendChatRoomMsg(options).then((res: any) => console.log(res));
  }

  function enableChat() {
    const options = {
      chatRoomId: roomId,
    };
    chatClient?.enableSendChatRoomMsg(options).then((res: any) => console.log(res));
  }

  // const handleSendMessage = async () => {
  //   console.log("sending message");
  //   if (message.trim()) {
  //     try {
  //       const options: AgoraChatType.CreateMsgType = {
  //         chatType: "chatRoom", // Sets the chat type as a one-to-one chat.
  //         type: "txt", // Sets the message type.
  //         to: roomId, // Sets the recipient which is the chat room.
  //         msg: message, // Sets the message content.
  //         from: user?.role === "teacher" ? "Teacher" : `${user?.firstName} ${user?.lastName}`,
  //       };
  //       const msg = AgoraChat.message.create(options);

  //       await chatClient?.send(msg);
  //       console.log(`Message send to  ${message}`);
  //       setLogs((prev) => [
  //         ...prev,
  //         { username: user?.role === "teacher" ? "Teacher" : `${user?.firstName} ${user?.lastName}`, message },
  //       ]);
  //       setMessage("");
  //     } catch (error: any) {
  //       console.log(`Message send failed: ${error.message}`);
  //       if (error.message == "not login") {
  //         handleLogin();
  //         // handleSendMessage();
  //       }
  //     }
  //   } else {
  //     console.log("Please enter message content");
  //   }
  // };

  return (
    <>
      <div className="h-[500px] min-w-[300px] flex flex-col relative">
        <div
          className="flex-1 overflow-y-auto p-4 space-y-4"
          ref={(el) => {
            if (el) {
              el.scrollTop = el.scrollHeight;
            }
          }}
        >
          {logs?.map((log, i) => <Chat key={i} {...log} />)}
        </div>

        <div className="sticky bottom-0 p-4 bg-white border-t">
          <div className="flex items-center gap-2.5">
            <Input
              className="border-[0.5px] border-custom-blue"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSendChatMessage(message);
                  setMessage("");
                }
              }}
            />
            <Button
              onClick={() => {
                handleSendChatMessage(message);
                setMessage("");
              }}
              size="icon"
              className="size-8 rounded-full "
              style={{
                background: "linear-gradient(101.97deg, #2F327D 49.27%, #427FFF 115.6%)",
              }}
            >
              <Send size={16} color="#FFF" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

function Chat({ username, message }: { username: string; message: string }) {
  return (
    <div className="flex gap-2">
      <div className="size-[40.25px] rounded-full min-w-[40.25px]">
        <Image src="/images/nuel.png" alt="sender placeholder image" width={40.25} height={40.25} />
      </div>
      <div className="flex-1">
        <p className="font-normal text-[8px] text-[#8999A9] mb-1 ">{username} to Meeting group chat</p>
        <div className="p-2 px-3 flex items-center rounded-[100px] bg-[#F2F5F8]">
          <p className="text-[8px] lg:text-xs font-normal mb-0 text-[#4E4B66]">{message}</p>
        </div>
      </div>
    </div>
  );
}

export default ChatRoom;
