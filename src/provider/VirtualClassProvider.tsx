"use client";

import useUserInfo from "@/hooks/useUserInfo";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import AgoraChat, { type AgoraChat as AgoraChatType } from "agora-chat";
import React, { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface VirtualClassContextType {
  chatRoomId: string;
  logs: { username: string; message: string }[];
  setLogs: React.Dispatch<React.SetStateAction<VirtualClassContextType["logs"]>>;
  chatClient: AgoraChatType.Connection | null;
  handleChatLogin: (token: string) => void;
  handleSendChatMessage: (message: string) => Promise<void>;
}

const VirtualClassContext = createContext<VirtualClassContextType | undefined>(undefined);

const roomId = "282040573427713";

export const VirtualClassProvider = ({ children }: { children: ReactNode }) => {
  const user = useUserInfo();
  const userId = user?.userId || "";
  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;
  const chatClient = useRef<AgoraChatType.Connection | null>(null);
  // const RTMClient = useRef<any | null>(new RTM(appId, userId));

  const { sendMessage } = useLiveClassStore();
  const [logs, setLogs] = useState<{ username: string; message: string }[]>([]);

  const [whiteboardRoom, setWhiteboardRoom] = useState();
  const [whiteboardInstance, setWhiteboardInstance] = useState<any>();

  const [messagingChannelName, setMessagingChannelName] = useState("Chat_room");

  // Setup chat
  useEffect(() => {
    // Initializes the Web client.
    if (appId) {
      chatClient.current = new AgoraChat.connection({
        appKey: process.env.NEXT_PUBLIC_AGORA_CHAT_APP_ID!,
      });
      chatClient.current.addEventHandler("connection&message", {
        // Occurs when the app is connected to Agora Chat.
        onConnected: () => {
          console.log(`User ${userId} Connect success !`);
        },
        // Occurs when the app is disconnected from Agora Chat.
        onDisconnected: () => {
          console.log(`User Logout!`);
        },
        // Occurs when a text message is received.
        onTextMessage: (message: any) => {
          console.log("received text message", { message });
          console.log(`${message.from}: ${message.msg}`);
          setLogs((prev) => [...prev, { username: message.from, message: message.msg }]);
        },
        // Occurs when the token is about to expire.
        onTokenWillExpire: () => {
          console.log("Token is about to expire");
        },
        // Occurs when the token has expired.
        onTokenExpired: () => {
          console.log("Token has expired");
        },
        onError: (error: any) => {
          console.log(`on error: ${error.message}`);
        },
      });
      // handleLogin();
    }
  }, [userId, appId]);

  // login to chat room
  const handleLogin = (token: string) => {
    if (chatClient && chatClient.current) {
      const options = {
        roomId: roomId,
        message: "reason",
      };
      chatClient.current.open({
        user: userId.split("-").join(""), // Agora Chat requires a string without hyphens
        accessToken: token, //user token
      });

      if (userId) {
        chatClient.current
          .joinChatRoom(options)
          .then((res: any) => console.log({ login: res }))
          .catch((error: any) => console.error("Error joining chat room", error.message));
      } else {
        console.log("Please enter userId and token");
      }
    } else {
      throw Error("Error joining chat room");
    }
  };

  // send message to chat room
  const handleSendChatMessage = async (message: string) => {
    console.log("sending message");
    if (message.trim() && chatClient.current) {
      try {
        const options: AgoraChatType.CreateMsgType = {
          chatType: "chatRoom", // Sets the chat type as a one-to-one chat.
          type: "txt", // Sets the message type.
          to: roomId, // Sets the recipient which is the chat room.
          msg: message, // Sets the message content.
          from: user?.role === "teacher" ? "Teacher" : `${user?.firstName} ${user?.lastName}`,
        };
        const msg = AgoraChat.message.create(options);

        await chatClient.current.send(msg);
        console.log(`Message send to  ${message}`);
        setLogs((prev) => [
          ...prev,
          { username: user?.role === "teacher" ? "Teacher" : `${user?.firstName} ${user?.lastName}`, message },
        ]);
      } catch (error: any) {
        console.log(`Message send failed: ${error.message}`);
      }
    } else {
      console.log("Please enter message content");
    }
  };

  // setup whiteboard
  useEffect(() => {
    let mounted = true;
    const initializeWhiteboard = async () => {
      console.log("calling", user?.userId?.split("-").join(""));
      try {
        const WhiteWebSdk = window.WhiteWebSdk;
        if (!WhiteWebSdk) {
          throw new Error("WhiteWebSdk not found. Script might not have loaded correctly.");
        }
        console.log({ WhiteWebSdk });

        const sdk = new WhiteWebSdk({
          appIdentifier: "dd3WUBWNEfCa-0PUNpTmGw/BukuriWkR8YhHA",
          region: "us-sv",
          preloadDynamicPPT: false,
        });

        setWhiteboardInstance(sdk);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log("Error initializing WhiteWebSDK:", errorMessage);
        console.log("Error initializing WhiteWebSDK:", error);
      }
    };
    if (user && user?.role !== "student") {
      initializeWhiteboard();
    }
    return () => {
      mounted = false;
    };
  }, [user]);

  // function joinWhiteboardRoom() {
  //   if (whiteboardRoom) {
  //     whiteboardRoom.join();
  //   } else {
  //     console.error("Whiteboard room is not initialized");
  //   }
  // }

  const value = {
    logs,
    setLogs,
    chatClient: chatClient.current,
    handleChatLogin: handleLogin,
    handleSendChatMessage: handleSendChatMessage,
    chatRoomId: roomId,
  };

  return <VirtualClassContext.Provider value={value}>{children} </VirtualClassContext.Provider>;
};

// Custom hook to use the virtual class context
export const useVirtualClass = () => {
  const context = useContext(VirtualClassContext);
  if (context === undefined) {
    throw new Error("useVirtualClass must be used within a VirtualClassProvider");
  }
  return context;
};
