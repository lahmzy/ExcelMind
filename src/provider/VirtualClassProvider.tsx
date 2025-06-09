"use client";

import {
  TEACHER_END_RECORD_VIRTUAL_CLASSROOM,
  TEACHER_RECORD_VIRTUAL_CLASSROOM,
} from "@/hooks/graphql/mutations/teacher/virtualClass/mutations";
import useUserInfo from "@/hooks/useUserInfo";
import { useLiveClassStore as useStudentLiveClassStore } from "@/store/student-live-class-store";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { useMutation } from "@apollo/client";
import AgoraChat, { type AgoraChat as AgoraChatType } from "agora-chat";
import Script from "next/script";
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// Types
interface ChatLog {
  username: string;
  message: string;
}

interface VirtualClassContextType {
  chatRoomId: string;
  logs: ChatLog[];
  setLogs: React.Dispatch<React.SetStateAction<ChatLog[]>>;
  chatClient: AgoraChatType.Connection | null;
  handleChatLogin: (token: string) => void;
  handleSendChatMessage: (message: string) => Promise<void>;
  recordClass: VoidFunction;
  stopRecordClass: VoidFunction;
}

// Constants
const CHAT_EVENT_HANDLER = "connection&message";

// Context
const VirtualClassContext = createContext<VirtualClassContextType | undefined>(undefined);

export const useVirtualClass = () => {
  const context = useContext(VirtualClassContext);
  if (!context) {
    throw new Error("useVirtualClass must be used within a VirtualClassProvider");
  }
  return context;
};

export const VirtualClassProvider = ({ children }: { children: ReactNode }) => {
  // Hooks and State
  const user = useUserInfo();
  const chatClient = useRef<AgoraChatType.Connection | null>(null);
  const [logs, setLogs] = useState<ChatLog[]>([]);

  const { videoRoomInfo, setWhiteboardInstance, RTMClient, isRecording, sendMessage, setIsRecording } = useLiveClassStore();
  const { videoRoomInfo: studentVideoRoomInfo, setWhiteboardInstance: setStudentStudentWhiteboardInstance } =
    useStudentLiveClassStore();

  // Derived values
  const userId = user?.userId || "";
  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;
  const isStudent = user?.role === "student";
  const roomID = isStudent ? studentVideoRoomInfo?.roomUUID : videoRoomInfo?.roomUUID;
  const chatRoomAuthUUID = isStudent ? studentVideoRoomInfo?.chatroomUUID : videoRoomInfo?.chatroomUUID;

  // Chat handlers
  const initializeChatClient = () => {
    if (!appId) return;

    chatClient.current = new AgoraChat.connection({
      appKey: process.env.NEXT_PUBLIC_AGORA_CHAT_APP_ID!,
    });

    const eventHandlers = {
      onConnected: () => console.log(`User ${userId} Connect success !`),
      onDisconnected: () => console.log(`User Logout!`),
      onTextMessage: (message: any) => {
        setLogs((prev) => [...prev, { username: message.from, message: message.msg }]);
        toast.info(message.from, {
          description: message.msg,
          dismissible: true,
          position: "bottom-right",
        });
      },
      onTokenWillExpire: () => console.log("Token is about to expire"),
      onTokenExpired: () => console.log("Token has expired"),
      onError: (error: any) => console.log(`on error: ${error.message}`),
    };

    chatClient.current.addEventHandler(CHAT_EVENT_HANDLER, eventHandlers);
  };

  const handleLogin = (token: string) => {
    if (!chatClient.current || !chatRoomAuthUUID) {
      throw Error("Error joining room. Client or Room ID not found");
    }
    const uid = `${user?.firstName?.toLowerCase() || ""}_${user?.lastName?.toLowerCase() || ""}`;
    chatClient.current
      .open({
        user: uid,
        accessToken: token,
      })
      .then(() => {
        return chatClient.current?.joinChatRoom({
          roomId: chatRoomAuthUUID,
          message: "reason",
        });
      })
      .catch((error: any) => console.error("Error in chat login process:", error.message));
  };

  const handleSendChatMessage = async (message: string) => {
    if (!message.trim() || !chatClient.current || !chatRoomAuthUUID) {
      toast.error("Unable to send message");
      return;
    }
    const username = user?.role === "teacher" ? "Teacher" : `${user?.firstName} ${user?.lastName}`;
    try {
      const msg = AgoraChat.message.create({
        chatType: "chatRoom",
        type: "txt",
        to: chatRoomAuthUUID,
        msg: message,
        from: username,
      });
      await chatClient.current.send(msg);
      setLogs((prev) => [...prev, { username, message }]);
    } catch (error: any) {
      toast.error(`Failed to send message: ${error.message}`);
    }
  };

  // Recording
  const [startRecording] = useMutation(TEACHER_RECORD_VIRTUAL_CLASSROOM, {
    onCompleted: (data) => {
      toast.success(data.teacher_recordVirtualClassroom.message);
      setIsRecording(true);
      RTMClient.publish(
        roomID,
        JSON.stringify({
          text: JSON.stringify({ type: "recordingStarted" }),
          messageType: "ACTION",
        }),
      );
    },
    onError: (error) => toast.error(error.message),
  });
  // Recording
  const [stopRecording] = useMutation(TEACHER_END_RECORD_VIRTUAL_CLASSROOM, {
    onCompleted: (data) => {
      toast.success(data.teacher_stopRecordingVirtualClassroom.message);
      setIsRecording(false);
      RTMClient.publish(
        roomID,
        JSON.stringify({
          text: JSON.stringify({ type: "recordingEnded" }),
          messageType: "ACTION",
        }),
      );
    },
    onError: (error) => toast.error(error.message),
  });

  const recordClass = () => {
    console.log("RECORDING STARTED");
    if (isRecording) {
      stopRecording({
        variables: {
          roomUuid: videoRoomInfo.roomUUID,
        },
      });
    } else {
      startRecording({
        variables: {
          quality: "780p",
          roomUuid: videoRoomInfo.roomUUID,
        },
      });
    }
  };
  const stopRecordClass = () => {
    stopRecording({
      variables: {
        roomUuid: videoRoomInfo.roomUUID,
      },
    });
  };

  // Effects
  useEffect(() => {
    initializeChatClient();
  }, [userId, appId]);

  const [room, setRoom] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSDKLoaded, setIsSDKLoaded] = useState(false);
  const [status, setStatus] = useState<string>("Loading SDK...");

  // Handle script load
  const handleScriptLoad = () => {
    setIsSDKLoaded(true);
    setStatus("SDK loaded. Initializing whiteboard...");
  };

  // Initialize whiteboard after SDK is loaded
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
          setWhiteboardInstance(whiteWebSdk);
          setStudentStudentWhiteboardInstance(whiteWebSdk);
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
      if (room) {
        // Disconnect from the room if needed
        room.disconnect();
      }
    };
  }, [isSDKLoaded]);

  return (
    <VirtualClassContext.Provider
      value={{
        logs,
        setLogs,
        chatClient: chatClient.current,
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
    </VirtualClassContext.Provider>
  );
};

// export const VirtualClassProvider = ({ children }: { children: ReactNode }) => {
//   const chatClient = useRef<AgoraChatType.Connection | null>(null);
//   const [logs, setLogs] = useState<ChatLog[]>([]);

//   function handleLogin(token: string) {}

//   async function handleSendChatMessage(message: string) {}

//   function recordClass() {}

//   function stopRecordClass() {}

//   function handleScriptLoad() {}

//   return (
//     <VirtualClassContext.Provider
//       value={{
//         logs,
//         setLogs,
//         chatClient: chatClient.current,
//         handleChatLogin: handleLogin,
//         handleSendChatMessage,
//         // chatRoomId: chatRoomAuthUUID || "",
//         recordClass,
//         stopRecordClass,
//         chatRoomId: "",
//       }}
//     >
//       <Script
//         src="https://sdk.netless.link/white-web-sdk/2.15.16.js"
//         strategy="lazyOnload"
//         onLoad={handleScriptLoad}
//         onError={() => console.log("error loading script")}
//         id="white-web-sdk"
//       />
//       {children}
//     </VirtualClassContext.Provider>
//   );
// };
