"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import useUserInfo from "@/hooks/useUserInfo";
import { getLiveUserInfo } from "@/lib/utils";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { useEffect, useMemo, useRef, useState } from "react";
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

  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  // Calculate responsive grid layout
  const gridLayout = useMemo(() => {
    const count = users.length;

    if (isMobile) {
      // Mobile: prefer single column for better visibility
      if (count === 1) return { cols: 1, rows: 1 };
      if (count === 2) return { cols: 1, rows: 2 };
      if (count <= 4) return { cols: 2, rows: 2 };
      return { cols: 2, rows: Math.ceil(count / 2) };
    }

    if (isTablet) {
      // Tablet: moderate grid sizes
      if (count === 1) return { cols: 1, rows: 1 };
      if (count === 2) return { cols: 2, rows: 1 };
      if (count <= 4) return { cols: 2, rows: 2 };
      if (count <= 6) return { cols: 3, rows: 2 };
      return { cols: 3, rows: Math.ceil(count / 3) };
    }

    // Desktop: optimal grid layouts
    if (count === 1) return { cols: 1, rows: 1 };
    if (count === 2) return { cols: 2, rows: 1 };
    if (count <= 4) return { cols: 2, rows: 2 };
    if (count <= 6) return { cols: 3, rows: 2 };
    if (count <= 9) return { cols: 3, rows: 3 };
    if (count <= 12) return { cols: 4, rows: 3 };
    if (count <= 16) return { cols: 4, rows: 4 };

    const cols = Math.ceil(Math.sqrt(count));
    const rows = Math.ceil(count / cols);
    return { cols, rows };
  }, [users?.length, isMobile, isTablet]);

  const gridStyle = useMemo(() => {
    return {
      gridTemplateColumns: `repeat(${gridLayout.cols}, 1fr)`,
      gridTemplateRows: `repeat(${gridLayout.rows}, 1fr)`,
    };
  }, [gridLayout]);

  console.log({ localUser });
  return (
    <>
      {selectedAction === "whiteboard" ? (
        <Whiteboard />
      ) : (
        <div
          className={`grid ${getGridClass(users?.length || 1)} gap-4 h-full auto-rows-fr`}
          // style={{ gridTemplateColumns: `repeat(${users?.length || 1}, 1fr)` }}
          style={gridStyle}
        >
          <VideoTile
            key={localUser ? localUser.uid : ""}
            videoTrack={localUser ? localUser.videoTrack : null}
            audioTrack={localUser ? localUser.audioTrack : null}
            userName={`${user?.firstName} ${user?.lastName} - You`}
            isLocal={true}
            isVideoEnabled={localUser?.hasVideo ? true : false}
            isAudioEnabled={localUser?.hasAudio ? true : false}
            isScreenShare={false}
          />
          {remoteUsers.map((user) => (
            <VideoTile
              key={user.uid}
              videoTrack={user.videoTrack as IRemoteVideoTrack}
              audioTrack={user.audioTrack as IRemoteAudioTrack}
              userName={`${getLiveUserInfo(user.uid.toString())?.firstName} ${getLiveUserInfo(user.uid.toString())?.lastName} ${getLiveUserInfo(user.uid.toString())?.userType === "teacher" ? "- Teacher" : ""}`}
              isLocal={false}
              // isVideoEnabled={!!user.videoTrack}
              // isAudioEnabled={!!localUser?.audioTrack}
              isVideoEnabled={user?.hasVideo ? true : false}
              isAudioEnabled={user?.hasAudio ? true : false}
              isScreenShare={false}
            />
          ))}
        </div>
      )}
    </>
  );
}
