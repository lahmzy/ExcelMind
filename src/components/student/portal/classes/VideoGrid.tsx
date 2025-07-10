import VideoTile from "@/components/teacher/portal/teachings/liveClass/VideoTile";
import Whiteboard from "@/components/teacher/portal/teachings/liveClass/Whiteboard";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/use-media-query";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, getLiveUserInfo } from "@/lib/utils";
import { useLiveClassStore } from "@/store/student-live-class-store";
import { Maximize2 } from "iconsax-react";
import { Minimize2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export default function VideoGrid() {
  const user = useUserInfo();
  const [room, setRoom] = useState<any>(null);
  const [isFullScreenShare, setIsFullScreenShare] = useState(true);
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
    // Auto enable full screen when screen sharing starts
    if (screenShareUser) {
      setIsFullScreenShare(true);
    }
  }, [screenShareUser]);

  // Determine grid layout based on participant count
  const getGridClass = (count: number) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 9) return "grid-cols-3";
    return "grid-cols-4";
  };

  const users = [localUser, ...remoteUsers];
  const otherUsers = users.filter((user) => user?.uid !== screenShareUser?.toLowerCase());

  console.log({ localUser, screenShareUser, remoteUsers, users });

  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  // Calculate responsive grid layout for non-screen-share participants
  const gridLayout = useMemo(() => {
    const count = otherUsers.length;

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

    // Desktop: optimal grid layouts for sidebar
    if (count === 1) return { cols: 1, rows: 1 };
    if (count === 2) return { cols: 1, rows: 2 };
    if (count <= 4) return { cols: 1, rows: 4 };
    if (count <= 6) return { cols: 2, rows: 3 };
    return { cols: 2, rows: Math.ceil(count / 2) };
  }, [otherUsers?.length, isMobile, isTablet]);

  const gridStyle = useMemo(() => {
    return {
      gridTemplateColumns: `repeat(${gridLayout.cols}, 1fr)`,
      gridTemplateRows: `repeat(${gridLayout.rows}, 1fr)`,
    };
  }, [gridLayout]);

  // Regular grid layout when no screen sharing
  const regularGridLayout = useMemo(() => {
    const count = users.length;

    if (isMobile) {
      if (count === 1) return { cols: 1, rows: 1 };
      if (count === 2) return { cols: 1, rows: 2 };
      if (count <= 4) return { cols: 2, rows: 2 };
      return { cols: 2, rows: Math.ceil(count / 2) };
    }

    if (isTablet) {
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

  const regularGridStyle = useMemo(() => {
    return {
      gridTemplateColumns: `repeat(${regularGridLayout.cols}, 1fr)`,
      gridTemplateRows: `repeat(${regularGridLayout.rows}, 1fr)`,
    };
  }, [regularGridLayout]);

  if (whiteboard?.showWhiteboard) {
    return <Whiteboard />;
  }

  // No screen sharing - show regular grid
  if (!screenShareUser) {
    return (
      <div className="grid gap-4 h-full auto-rows-fr" style={regularGridStyle}>
        {users.map((item) => (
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
      </div>
    );
  }

  // Screen sharing active
  const screenSharingUser = users.find((user) => user?.uid === screenShareUser?.toLowerCase());

  return (
    <div className="h-full relative">
      {/* Full Screen Mode */}
      {isFullScreenShare ? (
        <>
          {/* Main screen share area */}
          <div className="h-full w-full">
            <VideoTile
              key={screenSharingUser ? screenSharingUser.uid : ""}
              videoTrack={screenSharingUser?.videoTrack ?? null}
              audioTrack={screenSharingUser?.audioTrack ?? null}
              userName={
                screenSharingUser?.uid === localUser?.uid
                  ? `${user?.firstName} ${user?.lastName} - You (Screen Share)`
                  : `${getLiveUserInfo(screenSharingUser?.uid.toString())?.firstName} ${getLiveUserInfo(screenSharingUser?.uid.toString())?.lastName} ${getLiveUserInfo(screenSharingUser?.uid.toString())?.userType === "teacher" ? "- Teacher" : ""} (Screen Share)`
              }
              isLocal={screenSharingUser?.uid?.toString()?.toLowerCase() === localUser?.uid}
              isVideoEnabled={screenSharingUser?.hasVideo ? true : false}
              isAudioEnabled={screenSharingUser?.hasAudio ? true : false}
              isScreenShare={true}
            />
          </div>

          {/* Participants sidebar/overlay */}
          {otherUsers.length > 0 && (
            <div
              className={cn(
                "absolute z-10 bg-black/80 backdrop-blur-sm rounded-lg p-2",
                isMobile ? "bottom-4 left-4 right-4 max-h-32" : "top-4 right-4 w-64 max-h-96",
              )}
            >
              <div
                className={cn(
                  "grid gap-2 overflow-y-auto",
                  isMobile ? "grid-flow-col auto-cols-max" : "grid-cols-1 auto-rows-max",
                )}
                style={isMobile ? {} : { maxHeight: "360px" }}
              >
                {otherUsers.map((item) => (
                  <div key={item ? item.uid : ""} className={cn("rounded overflow-hidden", isMobile ? "w-20 h-16" : "h-24")}>
                    <VideoTile
                      videoTrack={item?.videoTrack ?? null}
                      audioTrack={item?.audioTrack ?? null}
                      // userName={
                      //   item?.uid === localUser?.uid
                      //     ? `${user?.firstName} ${user?.lastName} - You`
                      //     : `${getLiveUserInfo(item?.uid.toString())?.firstName} ${getLiveUserInfo(item?.uid.toString())?.lastName} ${getLiveUserInfo(item?.uid.toString())?.userType === "teacher" ? "- Teacher" : ""}`
                      // }
                      userName={item?.uid.toString() || "User"}
                      isLocal={item?.uid?.toString()?.toLowerCase() === localUser?.uid}
                      isVideoEnabled={item?.hasVideo ? true : false}
                      isAudioEnabled={item?.hasAudio ? true : false}
                      isScreenShare={false}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Toggle button */}
          <Button
            variant="outline"
            size="sm"
            className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-sm border-white/20 text-white hover:bg-black/60"
            onClick={() => setIsFullScreenShare(false)}
          >
            <Minimize2 className="h-4 w-4 mr-2" />
            Exit Full Screen
          </Button>
        </>
      ) : (
        /* Split Screen Mode */
        <div className="grid gap-2 h-full grid-cols-2">
          {/* Screen share area */}
          <div className="relative">
            <VideoTile
              key={screenSharingUser ? screenSharingUser.uid : ""}
              videoTrack={screenSharingUser?.videoTrack ?? null}
              audioTrack={screenSharingUser?.audioTrack ?? null}
              userName={
                screenSharingUser?.uid === localUser?.uid
                  ? `${user?.firstName} ${user?.lastName} - You (Screen Share)`
                  : `${getLiveUserInfo(screenSharingUser?.uid.toString())?.firstName} ${getLiveUserInfo(screenSharingUser?.uid.toString())?.lastName} ${getLiveUserInfo(screenSharingUser?.uid.toString())?.userType === "teacher" ? "- Teacher" : ""} (Screen Share)`
              }
              isLocal={screenSharingUser?.uid?.toString()?.toLowerCase() === localUser?.uid}
              isVideoEnabled={screenSharingUser?.hasVideo ? true : false}
              isAudioEnabled={screenSharingUser?.hasAudio ? true : false}
              isScreenShare={true}
            />

            {/* Full screen button */}
            <Button
              variant="outline"
              size="sm"
              className="absolute top-2 right-2 z-10 bg-black/80 backdrop-blur-sm border-white/20 text-white hover:bg-black/60"
              onClick={() => setIsFullScreenShare(true)}
            >
              <Maximize2 className="h-4 w-4 mr-2" />
              Full Screen
            </Button>
          </div>

          {/* Other participants area */}
          <div className="grid gap-2 h-full auto-rows-fr" style={gridStyle}>
            {otherUsers.map((item) => (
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
          </div>
        </div>
      )}
    </div>
  );
}
