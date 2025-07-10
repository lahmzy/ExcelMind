import { client } from "@/components/teacher/portal/teachings/liveClass/LiveClass";
import type { IAgoraRTCRemoteUser, ICameraVideoTrack, ILocalVideoTrack, IMicrophoneAudioTrack } from "agora-rtc-sdk-ng";
import { toast } from "sonner";
import { create } from "zustand";

// Don't initialize client at module level
// export let client: any = null;
let AgoraRTC: any = null;

// Initialize client only on client-side
const initializeAgoraClient = async () => {
  if (typeof window !== "undefined" && !client) {
    const AgoraRTCModule = await import("agora-rtc-sdk-ng");
    AgoraRTC = AgoraRTCModule.default;
    // client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
  }
  return client;
};

interface RemoteUser extends IAgoraRTCRemoteUser {
  name: string;
  screenShare: boolean;
}

interface StoreData {
  chatInfo: {
    userId: string;
    roomId: string;
    authToken: string;
  };
  screenShareUser: string | null;
  messagingChannelName: string;
  isVirtualClass: boolean;
  isLiveClass: boolean;
  selectedAction: string;
  isJoiningMeeting: boolean;
  showRightBar: string | null;
  localTracks: {
    videoTrack: ICameraVideoTrack | null;
    audioTrack: IMicrophoneAudioTrack | null;
    screenTrack: ILocalVideoTrack | null;
  };
  remoteUsers: RemoteUser[];
  setRemoteUsers: (users: RemoteUser[]) => void;
  localUser: {
    uid: string;
    name?: string;
    videoTrack: ICameraVideoTrack | null;
    audioTrack: IMicrophoneAudioTrack | null;
    hasAudio: boolean;
    hasVideo: boolean;
    isLocal: boolean;
  } | null;
  setLocalUser: (user: NonNullable<Partial<StoreData["localUser"]>>) => void;
  localUserControls: {
    isVideoEnabled: boolean;
    isAudioEnabled: boolean;
    isScreenSharing: boolean;
  };
  whiteboardRoom: any;
  whiteboardInstance: any;
  RTMClient: any;
  whiteboard: {
    showWhiteboard: boolean;
  };
  handRaised: boolean;
  roomInfo: {
    // classroomId: string;
    periodId: string;
    userUUID: string | null;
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
  totalUnreadMessages: number;
}

interface StoreAction {
  setMessagingChannelName: (val: string) => void;
  setScreenShareUser: (val: string | null) => void;
  setIsVirtualClass: (isVirtualClass: boolean) => void;
  setIsLiveClass: (isLiveClass: boolean) => void;
  setChatInfo: (chatInfo: StoreData["chatInfo"]) => void;
  setIsJoiningMeeting: (isLiveClass: boolean) => void;
  setSelectedAction: (action: string) => void;
  setLocalTracks: (val: Partial<StoreData["localTracks"]>) => void;
  setLocalUserControls: (val: Partial<StoreData["localUserControls"]>) => void;
  toggleVideo: VoidFunction;
  toggleAudio: VoidFunction;
  toggleScreenShare: VoidFunction;
  leave: VoidFunction;
  setWhiteboardRoom: (val: any) => void;
  setWhiteboardInstance: (val: any) => void;
  setWhiteboard: (val: Partial<StoreData["whiteboard"]>) => void;
  setShowRightBar: (val?: string) => void;
  setRTMClient: (val: any) => void;
  muteAll: VoidFunction;
  toggleHandRaise: (sender: string) => void;
  forceMuteAudio: VoidFunction;
  initializeWhiteboard: (roomOptions: any) => void;
  setVideoRoomInfo: (val: Partial<StoreData["videoRoomInfo"]>) => void;
  setRoomInfo: (val: Partial<StoreData["roomInfo"]>) => void;
  initializeClient: () => Promise<any>;
  incrementTotalUnreadMessages: () => void;
  resetTotalUnreadMessages: () => void;
}

export const useLiveClassStore = create<StoreData & StoreAction>()((set, get) => {
  // Initial state
  const initialState: StoreData = {
    totalUnreadMessages: 0,
    roomInfo: {
      periodId: "",
      userUUID: "",
    },
    videoRoomInfo: {
      chatToken: "",
      chatroomUUID: "",
      roomUUID: "",
      signalToken: "",
      token: "",
      userId: "",
      whiteboardToken: "",
      whiteboardRoomUUID: "",
    },
    chatInfo: {
      userId: "",
      roomId: "",
      authToken: "",
    },
    handRaised: false,
    screenShareUser: null,
    isVirtualClass: false,
    showRightBar: null,
    messagingChannelName: "",
    RTMClient: null,
    whiteboard: {
      showWhiteboard: false,
    },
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
    setLocalUser: (user) =>
      set((prev) => ({
        localUser: prev.localUser
          ? { ...prev.localUser, ...user }
          : { uid: "", videoTrack: null, audioTrack: null, hasAudio: false, hasVideo: false, isLocal: true, ...user },
      })),
  };

  // Basic state setters
  const setters = {
    resetTotalUnreadMessages: () => set({ totalUnreadMessages: 0 }),
    setRoomInfo: (val: Partial<StoreData["roomInfo"]>) => set((prev) => ({ roomInfo: { ...prev.roomInfo, ...val } })),
    setVideoRoomInfo: (val: Partial<StoreData["videoRoomInfo"]>) =>
      set((prev) => ({ videoRoomInfo: { ...prev.videoRoomInfo, ...val } })),
    setScreenShareUser: (val: string | null) => set({ screenShareUser: val }),
    setIsVirtualClass: (isVirtualClass: boolean) => set({ isVirtualClass }),
    setIsLiveClass: (isLiveClass: boolean) => set({ isLiveClass }),
    setSelectedAction: (action: string) => set({ selectedAction: action }),
    setIsJoiningMeeting: (val: boolean) => set({ isJoiningMeeting: val }),
    setLocalTracks: (val: Partial<StoreData["localTracks"]>) => set((prev) => ({ localTracks: { ...prev.localTracks, ...val } })),
    setLocalUserControls: (val: Partial<StoreData["localUserControls"]>) =>
      set((store) => ({ localUserControls: { ...store.localUserControls, ...val } })),
    setWhiteboard: (val: Partial<StoreData["whiteboard"]>) => set((prev) => ({ whiteboard: { ...prev.whiteboard, ...val } })),
    setWhiteboardRoom: (val: any) => set({ whiteboardRoom: val }),
    setWhiteboardInstance: (val: any) => set({ whiteboardInstance: val }),
    setRTMClient: (val: any) => set({ RTMClient: val }),
    setShowRightBar: (val?: string) => set((prev) => ({ showRightBar: val ? val : null })),
    setChatInfo: (val: Partial<StoreData["chatInfo"]>) => set((prev) => ({ chatInfo: { ...prev.chatInfo, ...val } })),
    setMessagingChannelName: (val: string) => set({ messagingChannelName: val }),
    initializeClient: async () => {
      return await initializeAgoraClient();
    },
  };

  // Media control methods
  const mediaControls = {
    toggleVideo: async () => {
      const currentClient = await initializeAgoraClient();
      if (!currentClient) return;

      const { localTracks, localUserControls, localUser, isVirtualClass } = get();
      if (!localTracks.videoTrack) return;
      const newState = !localUserControls.isVideoEnabled;
      await localTracks.videoTrack.setEnabled(newState);
      if (!localUser) return;
      set((state) => ({
        localUserControls: { ...state.localUserControls, isVideoEnabled: newState },
        localUser: { ...localUser, hasVideo: newState },
      }));
      if (isVirtualClass) {
        console.log({ currentClient, localTracks });
        if (newState && localTracks.videoTrack) {
          await currentClient.publish([localTracks.videoTrack]);
        } else if (!newState && localTracks.videoTrack) {
          await currentClient.unpublish([localTracks.videoTrack]);
        }
      }
    },

    toggleAudio: async () => {
      const currentClient = await initializeAgoraClient();
      if (!currentClient) return;

      const { localTracks, localUserControls, localUser, isVirtualClass } = get();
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
          await currentClient.publish([localTracks.audioTrack]);
        } else if (!newState && localTracks.audioTrack) {
          await currentClient.unpublish([localTracks.audioTrack]);
        }
      }
    },

    forceMuteAudio: async () => {
      const currentClient = await initializeAgoraClient();
      if (!currentClient) return;

      const { localTracks, localUser, isVirtualClass } = get();
      if (!localTracks.audioTrack) return;
      await localTracks.audioTrack.setEnabled(false);
      if (!localUser) return;
      set((state) => ({
        localUserControls: { ...state.localUserControls, isAudioEnabled: false },
        localUser: { ...localUser, hasAudio: false },
      }));
      if (isVirtualClass) {
        await currentClient.unpublish([localTracks.audioTrack]);
      }
    },

    toggleScreenShare: async () => {
      const { localTracks, localUserControls } = get();
      if (localUserControls.isScreenSharing) {
        await handleStopScreenSharing(localTracks, set);
      } else {
        await handleStartScreenSharing(localTracks, set, get);
      }
    },

    initializeWhiteboard: async (joinRoomParams: any) => {
      const { whiteboardInstance } = get();
      try {
        const roomInstance = await whiteboardInstance.joinRoom(joinRoomParams);
        if (typeof window !== "undefined") {
          const whiteboardElement = document.getElementById("whiteboard") as HTMLDivElement;
          if (whiteboardElement) {
            roomInstance.bindHtmlElement(whiteboardElement);
            roomInstance.setMemberState({
              currentApplianceName: "rectangle",
              strokeColor: [255, 182, 193],
              strokeWidth: 12,
            });
          }
        }
        console.log({ whiteboardInstance, roomInstance });
        set({ whiteboardRoom: roomInstance });
      } catch (err: any) {
        console.error("Failed to join whiteboard room:", err);
        toast.error("Failed to join whiteboard room");
      }
    },
    incrementTotalUnreadMessages: () => {
      const { totalUnreadMessages } = get();
      set({ totalUnreadMessages: totalUnreadMessages + 1 });
    },
  };

  // Session management methods
  const sessionControls = {
    leave: async () => {
      const currentClient = await initializeAgoraClient();
      const { localTracks } = get();
      try {
        await cleanupTracks(localTracks);
        if (currentClient) {
          await currentClient.leave();
        }
        resetState(set);
        window.location.href = "/student/classes";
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

    toggleHandRaise: async (sender: string) => {
      const { RTMClient, messagingChannelName, localUser, handRaised } = get();
      console.log({ localUser, RTMClient });

      try {
        if (!localUser || !RTMClient) throw Error("User or client not found");
        set({ handRaised: !handRaised });
        await RTMClient.publish(
          messagingChannelName,
          JSON.stringify({
            text: JSON.stringify({
              type: "control",
              action: handRaised ? "handLowered" : "handRaised",
              user: sender,
            }),
            messageType: "ACTION",
          }),
        );
      } catch (error) {
        console.error("Error toggling hand raise:", error);
        toast.error("Failed to toggle hand raise");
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

  return {
    ...initialState,
    ...setters,
    ...mediaControls,
    ...sessionControls,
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
) => {
  if (!localTracks.screenTrack) return;

  try {
    const currentClient = await initializeAgoraClient();
    if (currentClient) {
      await currentClient.unpublish(localTracks.screenTrack);
    }
    localTracks.screenTrack.close();

    set((state) => ({
      localTracks: { ...state.localTracks, screenTrack: null },
      localUserControls: { ...state.localUserControls, isScreenSharing: false },
    }));
  } catch (error) {
    console.error("Error stopping screen sharing:", error);
    toast.error("Failed to stop screen sharing");
  }
};

const handleStartScreenSharing = async (
  localTracks: StoreData["localTracks"],
  set: (fn: (state: ScreenShareState) => Partial<ScreenShareState>) => void,
  get: () => StoreData & { toggleScreenShare: VoidFunction },
) => {
  if (typeof window === "undefined") return;

  try {
    const currentClient = await initializeAgoraClient();
    if (!currentClient || !AgoraRTC) return;

    if (localTracks.videoTrack) {
      await currentClient.unpublish(localTracks.videoTrack);
    }

    const screenTrackResult = await AgoraRTC.createScreenVideoTrack({
      displaySurface: "browser",
    });

    const screenTrack = Array.isArray(screenTrackResult) ? screenTrackResult[0] : screenTrackResult;
    await currentClient.publish(screenTrack);

    screenTrack.on("track-ended", () => {
      const store = get();
      if (typeof store.toggleScreenShare === "function") {
        store.toggleScreenShare();
      }
    });

    set((state: ScreenShareState) => ({
      localTracks: { ...state.localTracks, screenTrack },
      localUserControls: { ...state.localUserControls, isScreenSharing: true },
    }));
  } catch (error) {
    console.error("Error sharing screen:", error);
    toast.error("Screen sharing failed", {
      description: "Failed to start screen sharing. Please try again.",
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
    isVirtualClass: false,
  }));
};
