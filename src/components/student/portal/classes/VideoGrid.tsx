import VideoTile from "@/components/teacher/portal/teachings/liveClass/VideoTile";
import Whiteboard from "@/components/teacher/portal/teachings/liveClass/Whiteboard";
import useUserInfo from "@/hooks/useUserInfo";
import { cn } from "@/lib/utils";
import { useLiveClassStore } from "@/store/student-live-class-store";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { useEffect, useRef, useState } from "react";

export default function VideoGrid() {
  //   const [screenSharingParticipant, setScreenSharingParticipant] = useState<Participant | null>(null);
  //   const [otherParticipants, setOtherParticipants] = useState<Participant[]>([]);
  const user = useUserInfo();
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
    screenShareUser,
    whiteboard,
  } = useLiveClassStore();

  useEffect(() => {
    // const sharingParticipant = participants.find((p) => p.isScreenSharing) || null;
    // setScreenSharingParticipant(sharingParticipant);
    // setOtherParticipants(participants.filter((p) => !p.isScreenSharing));
  }, []);

  // Determine grid layout based on participant count
  const getGridClass = (count: number) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 9) return "grid-cols-3";
    return "grid-cols-4";
  };

  const users = [localUser, ...remoteUsers];

  console.log({ localUser, remoteUsers, selectedAction, screenShareUser });

  return (
    <>
      {whiteboard?.showWhiteboard ? (
        <Whiteboard />
      ) : (
        <div className={`grid ${getGridClass(users?.length || 1)} gap-4 h-full auto-rows-fr`}>
          <div
          // className={cn(screenShareUser === localUser?.uid.split("-").join("") ? "col-span-2" : "col-span-1", "h-full")}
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
          </div>
          {remoteUsers.map((user) => (
            <div
              key={user.uid}
              // className={cn(screenShareUser === user.uid.toString() ? "col-span-2" : "col-span-1", "h-full")} key={user.uid}
            >
              <VideoTile
                key={user.uid}
                videoTrack={user.videoTrack as IRemoteVideoTrack}
                audioTrack={user.audioTrack as IRemoteAudioTrack}
                userName={`User ${user.uid}`}
                isLocal={false}
                isVideoEnabled={!!user.videoTrack}
                isAudioEnabled={!!user.audioTrack}
                isScreenShare={false}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
