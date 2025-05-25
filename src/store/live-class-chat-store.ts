import { create } from "zustand";

import { client } from "@/components/teacher/portal/teachings/liveClass/LiveClass";
import AgoraRTC, {
  IAgoraRTCRemoteUser,
  type ICameraVideoTrack,
  type ILocalVideoTrack,
  type IMicrophoneAudioTrack,
} from "agora-rtc-sdk-ng";

import AgoraChat, { type AgoraChat as AgoraChatType } from "agora-chat";

interface StoreData {
  chatInfo: {
    userId: string;
    roomId: string;
    authToken: string;
  };
  chatClient: AgoraChatType.Connection | null;
}

interface StoreAction {
  setChatInfo: (chatInfo: StoreData["chatInfo"]) => void;
  setChatClient: (client: any) => void;
}

type StoreType = StoreData & StoreAction;

export const useLiveClassChatStore = create<StoreType>((set, get) => {
  const initialState: StoreData = {
    chatClient: new AgoraChat.connection({
      appKey: process.env.NEXT_PUBLIC_AGORA_CHAT_APP_ID!,
    }),
    chatInfo: {
      authToken: "",
      roomId: "",
      userId: "",
    },
  };
  const setters = {
    setChatInfo: (chatInfo: StoreData["chatInfo"]) => set({ chatInfo: chatInfo }),
    setChatClient: (val: AgoraChatType.Connection) => set({ chatClient: val }),
  };
  return { ...initialState, ...setters };
});
