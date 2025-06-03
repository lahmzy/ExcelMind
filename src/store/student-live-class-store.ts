import { create } from "zustand";

import { client } from "@/components/teacher/portal/teachings/liveClass/LiveClass";
import AgoraRTC, {
  IAgoraRTCRemoteUser,
  type ICameraVideoTrack,
  type ILocalVideoTrack,
  type IMicrophoneAudioTrack,
} from "agora-rtc-sdk-ng";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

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
    classroomId: string;
    userUUID: string | null;
  };
  videoRoomInfo: {
    chatToken: string | null;
    chatroomUUID: string | null;
    roomUUID: string | null;
    signalToken: string | null;
    token: string | null;
    whiteboardToken: string | null;
    whiteboardRoomUUID: string | null;
  };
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
}

export const useLiveClassStore = create<StoreData & StoreAction>()((set, get) => {
  // Initial state
  const initialState: StoreData = {
    roomInfo: {
      classroomId: "",
      userUUID: "",
    },
    videoRoomInfo: {
      chatToken: "",
      chatroomUUID: "",
      roomUUID: "",
      signalToken: "",
      token: "",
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
  };

  // Media control methods
  const mediaControls = {
    toggleVideo: async () => {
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
        if (newState && localTracks.videoTrack) {
          // If audio is being enabled, publish the audio track
          await client.publish([localTracks.videoTrack]);
        } else if (!newState && localTracks.videoTrack) {
          // If audio is being disabled, unpublish the audio track
          await client.unpublish([localTracks.videoTrack]);
        }
      }
    },

    toggleAudio: async () => {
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
          // If audio is being enabled, publish the audio track
          await client.publish([localTracks.audioTrack]);
        } else if (!newState && localTracks.audioTrack) {
          // If audio is being disabled, unpublish the audio track
          await client.unpublish([localTracks.audioTrack]);
        }
      }
    },
    forceMuteAudio: async () => {
      const { localTracks, localUser, isVirtualClass } = get();
      if (!localTracks.audioTrack) return;
      await localTracks.audioTrack.setEnabled(false);
      if (!localUser) return;
      set((state) => ({
        localUserControls: { ...state.localUserControls, isAudioEnabled: false },
        localUser: { ...localUser, hasAudio: false },
      }));
      if (isVirtualClass) {
        await client.unpublish([localTracks.audioTrack]);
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
        roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
        roomInstance.setMemberState({ currentApplianceName: "rectangle", strokeColor: [255, 182, 193], strokeWidth: 12 });
        console.log({ whiteboardInstance, roomInstance });
        set({ whiteboardRoom: roomInstance });
      } catch (err: any) {
        console.error("Failed to join whiteboard room:", err);
        toast.error("Failed to join whiteboard room");
      }
    },
  };

  // Session management methods
  const sessionControls = {
    leave: async () => {
      const { localTracks } = get();
      try {
        await cleanupTracks(localTracks);
        await client.leave();
        resetState(set);
        if (typeof window !== "undefined") {
          window.location.href = "/student/classes";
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
    await client.unpublish(localTracks.screenTrack);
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
  try {
    if (localTracks.videoTrack) {
      await client.unpublish(localTracks.videoTrack);
    }
    const screenTrackResult = await AgoraRTC.createScreenVideoTrack({ displaySurface: "browser" });
    // AgoraRTC.createScreenVideoTrack can return an array or a single track
    const screenTrack = Array.isArray(screenTrackResult) ? screenTrackResult[0] : screenTrackResult;
    await client.publish(screenTrack);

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
