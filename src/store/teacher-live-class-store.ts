import { useVirtualClass } from "@/provider/VirtualClassProvider";
import type { IAgoraRTCRemoteUser, ICameraVideoTrack, ILocalVideoTrack, IMicrophoneAudioTrack } from "agora-rtc-sdk-ng";
import { toast } from "sonner";
import { create } from "zustand";

// Don't import client directly - we'll handle this dynamically
// import { client } from "@/components/teacher/portal/teachings/liveClass/LiveClass"
let client: any = null;
let AgoraRTC: any = null;
let AgoraChat: any = null;

// Initialize client only on client-side
const initializeClient = async () => {
  if (typeof window !== "undefined" && !client) {
    try {
      // Import AgoraRTC
      const AgoraRTCModule = await import("agora-rtc-sdk-ng");
      AgoraRTC = AgoraRTCModule.default;
      client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

      // Import AgoraChat
      const AgoraChatModule = await import("agora-chat");
      AgoraChat = AgoraChatModule.AgoraChat;
    } catch (error) {
      console.error("Failed to initialize Agora modules:", error);
    }
  }
  return client;
};

interface RemoteUser extends IAgoraRTCRemoteUser {
  name: string;
}

interface StoreData {
  chatInfo: {
    userId: string;
    roomId: string;
    authToken: string;
    chatInstance?: any; // Changed from typeof AgoraChat to any
  };
  agoraRTCClient: any;
  messagingChannelName: string;
  isScreenShare: boolean;
  isVirtualClass: boolean;
  isLiveClass: boolean;
  selectedAction: string;
  isJoiningMeeting: boolean;
  showRightBar: boolean;
  localTracks: {
    videoTrack: ICameraVideoTrack | null;
    audioTrack: IMicrophoneAudioTrack | null;
    screenTrack: ILocalVideoTrack | null;
  };
  remoteUsers: RemoteUser[];
  setRemoteUsers: (users: RemoteUser[]) => void;
  localUser: {
    uid: string;
    videoTrack: ICameraVideoTrack | null;
    audioTrack: IMicrophoneAudioTrack | null;
    hasAudio: boolean;
    hasVideo: boolean;
    isLocal: boolean;
    name: string;
  } | null;
  setLocalUser: (user: NonNullable<StoreData["localUser"]>) => void;
  localUserControls: {
    isVideoEnabled: boolean;
    isAudioEnabled: boolean;
    isScreenSharing: boolean;
  };
  whiteboardState: boolean;
  whiteboardRoom: any;
  whiteboardInstance: any;
  RTMClient: any;
  roomInfo: {
    roomToken: string;
    chatToken: string | null;
    classArmId: string;
    periodId: string;
    startTime?: string;
    endTime?: string;
  };
  videoRoomInfo: {
    chatToken: string | null;
    chatroomUUID: string | null;
    roomUUID: string | null;
    signalToken: string | null;
    token: string | null;
    userId: string;
    whiteboardToken: string | null;
    whiteboardRoomUUID: string | null;
  };
  isRecording: boolean;
  totalUnreadMessages: number;
}

interface StoreAction {
  incrementTotalUnreadMessages: () => void;
  resetTotalUnreadMessages: () => void;
  setIsRecording: (val: boolean) => void;
  setVideoRoomInfo: (val: Partial<StoreData["videoRoomInfo"]>) => void;
  setRoomInfo: (val: Partial<StoreData["roomInfo"]>) => void;
  setIsVirtualClass: (isLiveClass: boolean) => void;
  setIsLiveClass: (isLiveClass: boolean) => void;
  setChatInfo: (chatInfo: StoreData["chatInfo"]) => void;
  setIsJoiningMeeting: (isLiveClass: boolean) => void;
  setSelectedAction: (action: string) => void;
  setLocalTracks: (val: Partial<StoreData["localTracks"]>) => void;
  setLocalUserControls: (val: Partial<StoreData["localUserControls"]>) => void;
  toggleVideo: (_: any, val: any) => void;
  toggleAudio: (_: any, val: any) => void;
  toggleScreenShare: VoidFunction;
  leave: VoidFunction;
  setWhiteboardRoom: (val: any) => void;
  setMessagingChannelName: (val: string) => void;
  setWhiteboardInstance: (val: any) => void;
  setShowRightBar: () => void;
  setRTMClient: (val: any) => void;
  setAgoraRTCClient: (val: any) => void;
  muteAll: VoidFunction;
  initializeWhiteboard: (roomOptions: any) => void;
  sendMessage: (val: string) => void;
  toggleWhiteboardState: VoidFunction;
  initializeAgoraClient: () => Promise<any>;
}

export const useLiveClassStore = create<StoreData & StoreAction>()((set, get) => {
  // Initial state
  const initialState: StoreData = {
    totalUnreadMessages: 0,
    isRecording: false,
    isScreenShare: false,
    chatInfo: {
      userId: "",
      roomId: "",
      authToken: "",
    },
    videoRoomInfo: {
      chatToken: null,
      chatroomUUID: null,
      roomUUID: null,
      signalToken: null,
      token: null,
      userId: "",
      whiteboardToken: null,
      whiteboardRoomUUID: null,
    },
    whiteboardState: false,
    roomInfo: {
      chatToken: "",
      roomToken: "",
      classArmId: "",
      periodId: "",
      startTime: "",
      endTime: "",
    },
    isVirtualClass: false,
    showRightBar: false,
    messagingChannelName: "Chat_room",
    RTMClient: null,
    agoraRTCClient: null,
    whiteboardRoom: null,
    whiteboardInstance: null,
    isLiveClass: false,
    selectedAction: "live-class",
    isJoiningMeeting: false,
    localTracks: {
      videoTrack: null,
      audioTrack: null,
      screenTrack: null,
    },
    localUser: null,
    remoteUsers: [],
    localUserControls: {
      isVideoEnabled: true,
      isAudioEnabled: true,
      isScreenSharing: false,
    },

    setRemoteUsers: (users) => set({ remoteUsers: users }),
    setLocalUser: (user) => set({ localUser: user }),
  };

  // Basic state setters
  const setters = {
    initializeAgoraClient: async () => {
      return await initializeClient();
    },
    resetTotalUnreadMessages: () => set({ totalUnreadMessages: 0 }),
    setVideoRoomInfo: (val: Partial<StoreData["videoRoomInfo"]>) =>
      set((prev) => ({ videoRoomInfo: { ...prev.videoRoomInfo, ...val } })),
    setRoomInfo: (val: Partial<StoreData["roomInfo"]>) => set((prev) => ({ roomInfo: { ...prev.roomInfo, ...val } })),
    setMessagingChannelName: (name: string) => set({ messagingChannelName: name }),
    setIsLiveClass: (isLiveClass: boolean) => set({ isLiveClass }),
    setIsVirtualClass: (isVirtualClass: boolean) => set({ isVirtualClass }),
    setSelectedAction: (action: string) => set({ selectedAction: action }),
    setIsJoiningMeeting: (val: boolean) => set({ isJoiningMeeting: val }),
    setLocalTracks: (val: Partial<StoreData["localTracks"]>) => set((prev) => ({ localTracks: { ...prev.localTracks, ...val } })),
    setLocalUserControls: (val: Partial<StoreData["localUserControls"]>) =>
      set((store) => ({ localUserControls: { ...store.localUserControls, ...val } })),
    setWhiteboardRoom: (val: any) => set({ whiteboardRoom: val }),
    setWhiteboardInstance: (val: any) => set({ whiteboardInstance: val }),
    setRTMClient: (val: any) => set({ RTMClient: val }),
    setAgoraRTCClient: (val: any) => set({ agoraRTCClient: val }),
    setShowRightBar: () => set((prev) => ({ showRightBar: !prev.showRightBar })),
    setChatInfo: (val: Partial<StoreData["chatInfo"]>) => set((prev) => ({ chatInfo: { ...prev.chatInfo, ...val } })),
    setIsRecording: (val: boolean) => set({ isRecording: val }),
  };

  // Media control methods
  const mediaControls = {
    toggleVideo: async (e: any, client: any) => {
      const { localTracks, localUserControls, localUser, isVirtualClass, agoraRTCClient } = get();
      if (!localTracks.videoTrack) return;
      const newState = !localUserControls.isVideoEnabled;
      await localTracks.videoTrack.setEnabled(newState);
      if (!localUser) return;
      console.log("Toggling video state:", newState);
      set((state) => ({
        localUserControls: { ...state.localUserControls, isVideoEnabled: newState },
        localUser: { ...localUser, hasVideo: newState },
      }));
      // user as joined a virtual class
      if (isVirtualClass) {
        if (newState && localTracks.videoTrack) {
          // If audio is being enabled, publish the audio track
          await client.publish([localTracks.videoTrack]);
        } else if (!newState && localTracks.videoTrack) {
          // If audio is being disabled, unpublish the audio track
          await client.unpublish([localTracks.videoTrack]);
        }
      }
    },

    toggleAudio: async (e: any, client: any) => {
      const { localTracks, localUserControls, localUser, isVirtualClass, agoraRTCClient } = get();
      if (!localTracks.audioTrack) return;
      const newState = !localUserControls.isAudioEnabled;
      await localTracks.audioTrack.setEnabled(newState);
      if (!localUser) return;
      set((state) => ({
        localUserControls: { ...state.localUserControls, isAudioEnabled: newState },
        localUser: { ...localUser, hasAudio: newState },
      }));
      if (isVirtualClass) {
        if (newState && localTracks.audioTrack) {
          // If audio is being enabled, publish the audio track
          await agoraRTCClient.publish([localTracks.audioTrack]);
        } else if (!newState && localTracks.audioTrack) {
          // If audio is being disabled, unpublish the audio track
          await agoraRTCClient.unpublish([localTracks.audioTrack]);
        }
      }
    },

    toggleScreenShare: async () => {
      const { localTracks, localUserControls, localUser } = get();
      console.log({ localUser });
      if (localUserControls.isScreenSharing) {
        await handleStopScreenSharing(localTracks, set, get);
      } else {
        await handleStartScreenSharing(localTracks, localUser?.uid || "", set, get);
      }
    },

    initializeWhiteboard: async (joinRoomParams: any) => {
      if (typeof window === "undefined") return;

      const { whiteboardInstance } = get();
      try {
        const roomInstance = await whiteboardInstance.joinRoom(joinRoomParams);
        const whiteboardElement = document.getElementById("whiteboard") as HTMLDivElement;
        if (whiteboardElement) {
          roomInstance.bindHtmlElement(whiteboardElement);
          roomInstance.setMemberState({
            currentApplianceName: "rectangle",
            strokeColor: [255, 182, 193],
            strokeWidth: 12,
          });
        }
        console.log({ whiteboardInstance, roomInstance });
        set({ whiteboardRoom: roomInstance });
      } catch (err: any) {
        console.error("Failed to join whiteboard room:", err);
        toast.error("Failed to join whiteboard room");
      }
    },

    toggleWhiteboardState: () => {
      const { whiteboardState, RTMClient, messagingChannelName, setSelectedAction } = get();
      set({ whiteboardState: !whiteboardState });
      RTMClient.publish(
        messagingChannelName,
        JSON.stringify({
          text: JSON.stringify({
            type: whiteboardState ? "whiteboardInactive" : "whiteboardActive",
          }),
          messageType: "ACTION",
        }),
      );
      setSelectedAction(whiteboardState ? "live-class" : "whiteboard");
    },

    muteAllUsers: () => {
      const { RTMClient, messagingChannelName } = get();
      RTMClient.publish(
        messagingChannelName,
        JSON.stringify({
          text: JSON.stringify({
            type: "MUTE_ALL",
          }),
          messageType: "ACTION",
        }),
      );
    },

    incrementTotalUnreadMessages: () => {
      const { totalUnreadMessages } = get();
      set({ totalUnreadMessages: totalUnreadMessages + 1 });
    },
  };

  // Session management methods
  const sessionControls = {
    leave: async () => {
      const currentClient = await initializeClient();
      if (!currentClient) return;

      const { localTracks } = get();
      try {
        await cleanupTracks(localTracks);
        await currentClient.leave();
        resetState(set);

        // Use safe window access
        if (typeof window !== "undefined") {
          window.location.reload();
        }
      } catch (error) {
        console.error("Error leaving meeting:", error);
        toast.error("Failed to leave meeting properly");
      }
    },

    removeUser: async (uid: string) => {
      const { remoteUsers, RTMClient, messagingChannelName } = get();
      try {
        await RTMClient.publish(messagingChannelName, {
          text: JSON.stringify({
            type: "control",
            action: "removeUser",
            userId: uid,
          }),
          messageType: "ACTION",
        });
        set({ remoteUsers: remoteUsers.filter((user) => user.uid !== uid) });
      } catch (error) {
        console.error("Error removing user:", error);
        toast.error("Failed to remove user");
      }
    },

    muteAll: async () => {
      const { RTMClient, messagingChannelName } = get();
      try {
        await RTMClient.publish(messagingChannelName, JSON.stringify({ messageType: "MUTE_ALL" }));
      } catch (error) {
        console.error("Error muting all users:", error);
      }
    },
  };

  const messaging = {
    sendMessage: async (message: string) => {
      const { RTMClient, messagingChannelName } = get();
      const publishOptions = { channelType: "MESSAGE" };
      try {
        await RTMClient.publish(messagingChannelName, message, publishOptions);
      } catch (error) {
        console.log("an error occurred sending message", error);
        if (error instanceof Error) {
          toast.error(error.message || "could not send message");
        } else {
          toast.error("could not send message");
        }
      }
    },
  };

  return {
    ...initialState,
    ...setters,
    ...mediaControls,
    ...sessionControls,
    ...messaging,
  };
});

interface ScreenShareState {
  localTracks: {
    videoTrack: ICameraVideoTrack | null;
    audioTrack: IMicrophoneAudioTrack | null;
    screenTrack: ILocalVideoTrack | null;
  };
  localUserControls: {
    isVideoEnabled: boolean;
    isAudioEnabled: boolean;
    isScreenSharing: boolean;
  };
}

// Helper functions
const handleStopScreenSharing = async (
  localTracks: StoreData["localTracks"],
  set: (fn: (state: ScreenShareState) => Partial<ScreenShareState>) => void,
  get: () => StoreData & StoreAction,
) => {
  const currentClient = await initializeClient();
  if (!currentClient) return;

  const { localUser } = get();
  if (!localTracks.screenTrack) return;

  try {
    await currentClient.unpublish(localTracks.screenTrack);
    localTracks.screenTrack.close();
    const { RTMClient, messagingChannelName, videoRoomInfo } = get();
    try {
      console.log("RUNNING SEND SCREEN SHARE STATUS");
      await RTMClient.publish(
        messagingChannelName,
        JSON.stringify({
          text: JSON.stringify({
            type: "control",
            action: "endShareScreen",
            userId: videoRoomInfo.userId,
          }),
          messageType: "ACTION",
        }),
      );
    } catch (error) {
      console.error("Error sending screen share status:", error);
    }

    set((state) => ({
      localTracks: { ...state.localTracks, screenTrack: null },
      localUserControls: { ...state.localUserControls, isScreenSharing: false },
      isScreenShare: false,
    }));
  } catch (error) {
    console.error("Error stopping screen sharing:", error);
    toast.error("Failed to stop screen sharing");
  }
};

const handleStartScreenSharing = async (
  localTracks: StoreData["localTracks"],
  localUserId: string,
  set: (fn: (state: ScreenShareState) => Partial<ScreenShareState>) => void,
  get: () => StoreData & StoreAction,
) => {
  if (typeof window === "undefined") return;

  const currentClient = await initializeClient();
  if (!currentClient || !AgoraRTC) return;

  try {
    if (localTracks.videoTrack) {
      await currentClient.unpublish(localTracks.videoTrack);
    }
    const screenTrackResult = await AgoraRTC.createScreenVideoTrack({
      displaySurface: "browser",
      encoderConfig: "1080p_1",
      optimizationMode: "detail",
    });
    console.log({ screenTrackResult });
    // AgoraRTC.createScreenVideoTrack can return an array or a single track
    const screenTrack = Array.isArray(screenTrackResult) ? screenTrackResult[0] : screenTrackResult;
    console.log("Screen track created:", screenTrack);
    await currentClient.publish(screenTrack);

    // send message that user with userId is sharing their screen
    const { RTMClient, messagingChannelName, localUser, videoRoomInfo } = get();
    console.log({ localUser });
    try {
      console.log("RUNNING SEND SCREEN SHARE STATUS");
      await RTMClient.publish(
        messagingChannelName,
        JSON.stringify({
          text: JSON.stringify({
            type: "control",
            action: "shareScreen",
            userId: videoRoomInfo.userId,
          }),
          messageType: "ACTION",
        }),
      );
    } catch (error) {
      console.error("Error sending screen share status:", error);
    }

    screenTrack.on("track-ended", () => {
      // Use the correct type for get()
      const store = get();
      if (typeof store.toggleScreenShare === "function") {
        store.toggleScreenShare();
      }
    });

    set((state: ScreenShareState) => ({
      localTracks: { ...state.localTracks, screenTrack },
      localUserControls: { ...state.localUserControls, isScreenSharing: true },
      isScreenShare: true,
    }));
  } catch (error: any) {
    console.error("Error sharing screen:", error);
    toast.error("Screen sharing failed", {
      description: error.message,
    });
  }
};

const cleanupTracks = async (localTracks: StoreData["localTracks"]) => {
  localTracks.audioTrack?.close();
  localTracks.videoTrack?.close();
  localTracks.screenTrack?.close();
};

const resetState = (
  set: (
    fn: (
      state: ScreenShareState & { remoteUsers?: any[]; isLiveClass?: boolean },
    ) => Partial<ScreenShareState & { remoteUsers?: any[]; isLiveClass?: boolean }>,
  ) => void,
) => {
  set((state) => ({
    localTracks: {
      videoTrack: null,
      audioTrack: null,
      screenTrack: null,
    },
    remoteUsers: [],
    isLiveClass: false,
  }));
};
