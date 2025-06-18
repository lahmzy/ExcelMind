import VideoTile from "@/components/teacher/portal/teachings/liveClass/VideoTile";
import Whiteboard from "@/components/teacher/portal/teachings/liveClass/Whiteboard";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, getLiveUserInfo } from "@/lib/utils";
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
  return (
    <>
      {whiteboard?.showWhiteboard ? (
        <Whiteboard />
      ) : (
        <div className={cn(screenShareUser && "grid gap-2 h-full grid-cols-2")}>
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
          <div className={`grid ${getGridClass(users?.length || 1)} gap-4 h-full auto-rows-fr`}>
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
