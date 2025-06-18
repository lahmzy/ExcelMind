"use client";

import useUserInfo from "@/hooks/useUserInfo";
import AgoraChat, { type AgoraChat as AgoraChatType } from "agora-chat";
import Script from "next/script";
import React, { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface ChatLog {
  username: string;
  message: string;
}

interface VirtualClassDataContextType {
  chatRoomId: string;
  logs: ChatLog[];
  setLogs: React.Dispatch<React.SetStateAction<ChatLog[]>>;
  chatClient: AgoraChatType.Connection | null;
  handleChatLogin: (token: string) => void;
  handleSendChatMessage: (message: string) => Promise<void>;
  recordClass: VoidFunction;
  stopRecordClass: VoidFunction;
}

const VirtualClassDataContext = createContext<VirtualClassDataContextType | undefined>(undefined);

interface VirtualClassDataProviderProps {
  children: ReactNode;
}

const CHAT_EVENT_HANDLER = "connection&message";

export const VirtualClassDataProvider: React.FC<VirtualClassDataProviderProps> = ({ children }) => {
  const user = useUserInfo();
  const agoraChatClient = useRef<AgoraChatType.Connection | null>(null);
  const [logs, setLogs] = useState<ChatLog[]>([]);
  const [data, setData] = useState<any>(null);
  const [isSDKLoaded, setIsSDKLoaded] = useState(false);
  const [status, setStatus] = useState<string>("Loading SDK...");
  const [error, setError] = useState<string | null>(null);

  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;
  const userId = user?.userId || "";

  const handleScriptLoad = () => {
    setIsSDKLoaded(true);
    setStatus("SDK loaded. Initializing whiteboard...");
  };

  function handleLogin() {}
  async function handleSendChatMessage() {}
  function recordClass() {}
  function stopRecordClass() {}

  useEffect(() => {
    if (!isSDKLoaded) return;
    if (typeof window !== "undefined") {
      const initializeWhiteboard = async () => {
        try {
          // Access the SDK from the window object
          const WhiteWebSdk = (window as any).WhiteWebSdk;
          if (!WhiteWebSdk) {
            throw new Error("WhiteWebSdk not found. Script might not have loaded correctly.");
          }
          // Initialize the SDK
          const whiteWebSdk = new WhiteWebSdk({
            appIdentifier: process.env.NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER || "",
            region: "us-sv",
          });
          // setWhiteboardInstance(whiteWebSdk);
          // setStudentStudentWhiteboardInstance(whiteWebSdk);
          // setRoom(roomInstance);
          setStatus("Whiteboard ready");
        } catch (err: any) {
          console.error("Failed to initialize whiteboard:", err);
          setError(err.message || "Failed to initialize whiteboard");
          setStatus("Error initializing whiteboard");
        }
      };
      initializeWhiteboard();
    }
    // Cleanup function
    return () => {
      //   if (room) {
      //     // Disconnect from the room if needed
      //     room.disconnect();
      //   }
    };
  }, [isSDKLoaded]);

  useEffect(() => {
    function initializeChatClient() {
      if (!appId) return;
      const chatInit = new AgoraChat.connection({
        appKey: process.env.NEXT_PUBLIC_AGORA_CHAT_APP_ID!,
      });

      // const eventHandlers = {
      //   onConnected: () => console.log(`User ${userId} Connect success !`),
      //   onDisconnected: () => console.log(`User Logout!`),
      //   onTextMessage: (message: any) => {
      //     setLogs((prev) => [...prev, { username: message.from, message: message.msg }]);
      //     toast.info(message.from, {
      //       description: message.msg,
      //       dismissible: true,
      //       position: "bottom-right",
      //     });
      //   },
      //   onTokenWillExpire: () => console.log("Token is about to expire"),
      //   onTokenExpired: () => console.log("Token has expired"),
      //   onError: (error: any) => console.log(`on error: ${error.message}`),
      // };

      // chatInit.addEventHandler(CHAT_EVENT_HANDLER, eventHandlers);
    }

    initializeChatClient();
  }, [userId, appId]);

  return (
    <VirtualClassDataContext.Provider
      value={{
        logs,
        setLogs,
        chatClient: agoraChatClient.current,
        handleChatLogin: handleLogin,
        handleSendChatMessage,
        // chatRoomId: chatRoomAuthUUID || "",
        recordClass,
        stopRecordClass,
        chatRoomId: "",
      }}
    >
      <Script
        src="https://sdk.netless.link/white-web-sdk/2.15.16.js"
        strategy="lazyOnload"
        onLoad={handleScriptLoad}
        onError={() => console.log("error loading script")}
        id="white-web-sdk"
      />
      {children}
    </VirtualClassDataContext.Provider>
  );
};

export const useVirtualClassData = (): VirtualClassDataContextType => {
  const context = useContext(VirtualClassDataContext);
  if (!context) {
    throw new Error("useVirtualClassData must be used within a VirtualClassDataProvider");
  }
  return context;
};
