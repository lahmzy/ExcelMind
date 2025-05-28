"use client";

declare global {
  interface Window {
    WhiteWebSdk: any;
  }
}

import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { useEffect, useRef, useState } from "react";
// import { DeviceType, RenderEngine, ScreenType } from "white-web-sdk";
import useUserInfo from "@/hooks/useUserInfo";
import VideoTile from "./VideoTile";
import Whiteboard from "./Whiteboard";

interface Participant {
  id: number;
  name: string;
  isScreenSharing: boolean;
  isSelf: boolean;
}

interface VideoGridProps {
  participants: Participant[];
  toggleScreenSharing: (id: number) => void;
}

export default function VideoGrid({ participants, toggleScreenSharing }: VideoGridProps) {
  const [screenSharingParticipant, setScreenSharingParticipant] = useState<Participant | null>(null);
  const [otherParticipants, setOtherParticipants] = useState<Participant[]>([]);

  const [room, setRoom] = useState<any>(null);
  const whiteBoardRef = useRef<HTMLDivElement>(null);

  const {
    remoteUsers,
    localTracks,
    localUser,
    localUserControls: { isScreenSharing },
    selectedAction,
    setWhiteboardRoom,
    setWhiteboardInstance,
  } = useLiveClassStore();

  const user = useUserInfo();
  
  useEffect(() => {
    const sharingParticipant = participants.find((p) => p.isScreenSharing) || null;
    setScreenSharingParticipant(sharingParticipant);
    setOtherParticipants(participants.filter((p) => !p.isScreenSharing));
  }, [participants]);

  // Determine grid layout based on participant count
  const getGridClass = (count: number) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 9) return "grid-cols-3";
    return "grid-cols-4";
  };

  const users = [localUser, ...remoteUsers];

  console.log({ localUser, remoteUsers, selectedAction });
  return (
    <>
      {selectedAction === "whiteboard" ? (
        <Whiteboard />
      ) : (
        <div
          className={`grid ${getGridClass(users?.length || 1)} gap-4 h-full auto-rows-fr`}
          // style={{ gridTemplateColumns: `repeat(${users?.length || 1}, 1fr)` }}
        >
          <VideoTile
            key={localUser ? localUser.uid : ""}
            videoTrack={localUser ? localUser.videoTrack : null}
            audioTrack={localUser ? localUser.audioTrack : null}
            userName={`${user?.firstName} ${user?.lastName}`}
            isLocal={false}
            isVideoEnabled={!!localUser?.videoTrack}
            isAudioEnabled={!!localUser?.audioTrack}
            isScreenShare={false}
          />
          {remoteUsers.map((user) => (
            <VideoTile
              key={user.uid}
              videoTrack={user.videoTrack as IRemoteVideoTrack}
              audioTrack={user.audioTrack as IRemoteAudioTrack}
              userName={`User ${user.uid}`}
              isLocal={false}
              isVideoEnabled={!!user.videoTrack}
              isAudioEnabled={!!localUser?.audioTrack}
              isScreenShare={false}
            />
          ))}
        </div>
      )}
    </>
  );
}
