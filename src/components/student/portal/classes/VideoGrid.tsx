import VideoTile from "@/components/teacher/portal/teachings/liveClass/VideoTile";
import Whiteboard from "@/components/teacher/portal/teachings/liveClass/Whiteboard";
import { useMediaQuery } from "@/hooks/use-media-query";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, getLiveUserInfo } from "@/lib/utils";
import { useLiveClassStore } from "@/store/student-live-class-store";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { useEffect, useMemo, useRef, useState } from "react";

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

  console.log({ localUser, screenShareUser, remoteUsers, users });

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

  return (
    <>
      {whiteboard?.showWhiteboard ? (
        <Whiteboard />
      ) : (
        <div className={cn("h-full",screenShareUser && "grid gap-2 h-full grid-cols-2")}>
          {screenShareUser &&
            users
              ?.filter((user) => user?.uid === screenShareUser?.toLowerCase())
              .map((item) => (
                <VideoTile
                  key={item ? item.uid : ""}
                  videoTrack={item?.videoTrack ?? null}
                  audioTrack={item?.audioTrack ?? null}
                  userName={
                    item?.uid === localUser?.uid
                      ? `${user?.firstName} ${user?.lastName} - You`
                      : `${getLiveUserInfo(item?.uid.toString())?.firstName} ${getLiveUserInfo(item?.uid.toString())?.lastName} ${getLiveUserInfo(item?.uid.toString())?.userType === "teacher" ? "- Teacher" : ""}`
                  }
                  isLocal={item?.uid?.toString()?.toLowerCase() === localUser?.uid}
                  isVideoEnabled={item?.hasVideo ? true : false}
                  isAudioEnabled={item?.hasAudio ? true : false}
                  isScreenShare={false}
                />
              ))}

          <div className={`grid gap-4 h-full auto-rows-fr`} style={gridStyle}>
            {screenShareUser?.toLowerCase() !== localUser?.uid && (
              <div>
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
              </div>
            )}
            {remoteUsers
              .filter((item) => item.uid !== screenShareUser?.toLowerCase())
              .map((user) => (
                <div key={user.uid}>
                  <VideoTile
                    key={user.uid}
                    videoTrack={user.videoTrack as IRemoteVideoTrack}
                    audioTrack={user.audioTrack as IRemoteAudioTrack}
                    userName={`${getLiveUserInfo(user.uid.toString())?.firstName} ${getLiveUserInfo(user.uid.toString())?.lastName} ${getLiveUserInfo(user.uid.toString())?.userType === "teacher" ? "- Teacher" : ""}`}
                    isLocal={false}
                    isVideoEnabled={user?.hasVideo ? true : false}
                    isAudioEnabled={user?.hasAudio ? true : false}
                    isScreenShare={false}
                  />
                </div>
              ))}
          </div>
        </div>
      )}
    </>
  );
}
