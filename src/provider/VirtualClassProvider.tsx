import useUserInfo from "@/hooks/useUserInfo";
import AgoraChat, { type AgoraChat as AgoraChatType } from "agora-chat";
import AgoraRTM from "agora-rtm-sdk";
import React, { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface VirtualClassContextType {
  logs: { username: string; message: string }[];
  setLogs: React.Dispatch<React.SetStateAction<VirtualClassContextType["logs"]>>;
  chatClient: AgoraChatType.Connection | null;
}

const VirtualClassContext = createContext<VirtualClassContextType | undefined>(undefined);
const { RTM } = AgoraRTM;

const token =
  "007eJxSYMgX4ued966h7aJ07lXGprVfmh53GAZNln/hpNK8RCPqNLsCQ7KhmYWpkaWFoYGxsYmRoUFSWpJxUmKqsZGxWYqxear55Br9DAUPRoZogZ9MjAysDIwMjAwgvgJDUpq5cbKJUZppYlqiSaplkqW5pYlharJlqmliSmJaqgEgAAD///xyJJQ=";
const roomId = "280690081988609";

export const VirtualClassProvider = ({ children }: { children: ReactNode }) => {
  const user = useUserInfo();
  const userId = user?.userId || "";
  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;
  const chatClient = useRef<AgoraChatType.Connection | null>(null);
  const RTMClient = useRef<any | null>(new RTM(appId, userId));

  const [logs, setLogs] = useState<{ username: string; message: string }[]>([]);

  const [whiteboardRoom, setWhiteboardRoom] = useState();
  const [whiteboardInstance, setWhiteboardInstance] = useState();

  const [messagingChannelName, setMessagingChannelName] = useState("Chat_room");

  // Setup chat
  useEffect(() => {
    // Initializes the Web client.
    if (appId) {
      chatClient.current = new AgoraChat.connection({
        appKey: process.env.NEXT_PUBLIC_AGORA_CHAT_APP_ID!,
      });
      console.log("current client", chatClient?.current);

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
      handleLogin();
    }
  }, [userId, appId, token]);

  // login to chat room
  const handleLogin = () => {
    if (chatClient && chatClient.current) {
      const options = {
        roomId: roomId,
        message: "reason",
      };

      chatClient.current.open({
        user: userId,
        accessToken: token,
      });

      if (userId) {
        chatClient.current.joinChatRoom(options).then((res: any) => console.log({ login: res }));
      } else {
        console.log("Please enter userId and token");
      }
    } else {
      toast.error("Error joining chat room");
    }
  };

  const sendMessage = async (message: string) => {
    const publishOptions = { channelType: "MESSAGE" };
    try {
      if (RTMClient.current === null) throw new Error("RTMClient is not initialized");
      await RTMClient.current.publish(messagingChannelName, message, publishOptions);
    } catch (error) {
      console.log("an error occurred sending message", error);
      if (error instanceof Error) {
        toast.error(error.message || "could not send message");
      } else {
        toast.error("could not send message");
      }
    }
  };
  // setup whiteboard
  useEffect(() => {
    let mounted = true;
    const initializeWhiteboard = async () => {
      console.log("calling", user?.userId?.split("-").join(""));
      try {
        // if (mounted) {
        const WhiteWebSdk = window.WhiteWebSdk;
        // if (!WhiteWebSdk) {
        //   throw new Error("WhiteWebSdk not found. Script might not have loaded correctly.");
        // }
        console.log({ WhiteWebSdk });

        const sdk = new WhiteWebSdk({
          appIdentifier: "dd3WUBWNEfCa-0PUNpTmGw/BukuriWkR8YhHA",
          region: "us-sv",
          preloadDynamicPPT: false,
        });

        console.log({ sdk });
        // setWhiteWebSdkInstance(sdk);
        setWhiteboardInstance(sdk);

        if (!sdk || !user) return;

        try {
          const joinRoomParams = {
            uuid: "53a62850345811f09949d1b0d0c623f5",
            uid: user?.userId.split("-").join(""),
            roomToken:
              "NETLESSROOM_YWs9UTNhQnI3X1VKSmI4Mm53biZub25jZT0xNzQ3NjIxNTkxMTA1MDAmcm9sZT0wJnNpZz05YTBiOTkzZjIwMzZmYzI4NTZjNjVjNmViMmFhYzNhYmVkOGJmOTc4MjhiZmMyZWEyMDBhMWIwZDM1M2JlYTE4JnV1aWQ9NTNhNjI4NTAzNDU4MTFmMDk5NDlkMWIwZDBjNjIzZjU",
          };
          const roomInstance = await sdk.joinRoom(joinRoomParams);
          roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
          roomInstance.setMemberState({
            currentApplianceName: "rectangle",
            strokeColor: [255, 182, 193],
            strokeWidth: 12,
          });

          console.log({ roomInstance });
          setWhiteboardRoom(roomInstance);

          if (user?.role !== "student") {
            console.log("running messaging");
            sendMessage(
              JSON.stringify({
                text: JSON.stringify({
                  type: "whiteboardActive",
                }),
                messageType: "ACTION",
              }),
            );
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : String(err);
          toast.error(`WhiteWebSdk ${errorMessage}`);
          console.error("Failed to join whiteboard room:", err);
        }
        // }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log("Error initializing WhiteWebSDK:", errorMessage);
        console.log("Error initializing WhiteWebSDK:", error);
      }
    };
    initializeWhiteboard();
    return () => {
      mounted = false;
    };
  }, [user]);

  const value = {
    logs,
    setLogs,
    chatClient: chatClient.current,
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
