"use client";

import useUserInfo from "@/hooks/useUserInfo";
import { getLiveUserInfo } from "@/lib/utils";
import { useLiveClassStore as useStudentLiveClassStore } from "@/store/student-live-class-store";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { createFastboard } from "@netless/fastboard";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { useEffect, useRef, useState } from "react";
import VideoTile from "./VideoTile";

const Whiteboard = () => {
  const { remoteUsers, localUser, videoRoomInfo, whiteboardInstance, sendMessage, setWhiteboardRoom } = useLiveClassStore();
  const [app, setApp] = useState<any>(null);

  const {
    remoteUsers: studentRemoteUsers,
    localUser: studentLocalUser,
    videoRoomInfo: studentVideoRoomInfo,
  } = useStudentLiveClassStore();

  const user = useUserInfo();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const uid = `${user?.firstName?.toLowerCase() || ""}_${user?.lastName?.toLowerCase() || ""}`;

    const uuid = user?.role !== "student" ? videoRoomInfo.whiteboardRoomUUID : studentVideoRoomInfo?.whiteboardRoomUUID;
    const roomToken = user?.role !== "student" ? videoRoomInfo.whiteboardToken : studentVideoRoomInfo?.whiteboardToken;

    //     if (user?.role !== "student") {
    //       sendMessage(
    //         JSON.stringify({
    //           text: JSON.stringify({
    //             type: "whiteboardActive",
    //           }),
    //           messageType: "ACTION",
    //         }),
    //       );
    //     }

    let mounted = true;

    if (!uuid || !roomToken) {
      throw new Error("Missing whiteboard room information");
    }

    if (!process.env.NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER) {
      throw new Error("Missing variables");
    }

    const joinRoomParams = {
      uuid,
      uid,
      roomToken,
    };

    // const joinRoomParams = {
    //   uuid: "d0be5880404211f09b8b575a734c19ed",
    //   uid,
    //   roomToken:
    //     "NETLESSROOM_YWs9UTNhQnI3X1VKSmI4Mm53biZleHBpcmVBdD0xNzQ4OTM1MjY5MzcxJm5vbmNlPTE3NDg5MzE2NjkzNzEwMCZyb2xlPTAmc2lnPTU1NTMxZjYwNTY3NTBjODEwNjRlNmQ0MWFhNTFmYWM4MDQxYTNkM2M3MmE0YWI5MzI2NTRhZDIzOTIxMTU3MmEmdXVpZD1kMGJlNTg4MDQwNDIxMWYwOWI4YjU3NWE3MzRjMTllZCUwQQ",
    // };

    // const initwhiteboard = async () => {
    //   try {
    //     var whiteWebSdk = new WhiteWebSdk({
    //       // Pass in your App Identifier.
    //       // Set the data center as Silicon Valley, US.
    //       region: "us-sv",
    //     });
    //     const roomInstance = await whiteWebSdk.joinRoom(joinRoomParams);
    //     roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
    //     roomInstance.setMemberState({
    //       currentApplianceName: "rectangle" as ApplianceNames,
    //       strokeColor: [255, 182, 193],
    //       strokeWidth: 12,
    //     });
    //   } catch (err) {
    //     if (mounted) {
    //       // setError(err);
    //       console.error("Fastboard error:", err);
    //     }
    //   }
    // };

    const initFastboard = async () => {
      try {
        const fastboardApp = await createFastboard({
          sdkConfig: {
            appIdentifier: process.env.NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER || "",
            region: "us-sv",
          },
          joinRoom: joinRoomParams,
          managerConfig: {
            cursor: true,
          },
        });

        if (mounted && containerRef.current) {
          fastboardApp.bindContainer(containerRef.current);
          setApp(fastboardApp);
        } else if (fastboardApp) {
          fastboardApp.destroy();
        }
      } catch (err) {
        if (mounted) {
          // setError(err);
          console.error("Fastboard error:", err);
        }
      }
    };

    // Only run on client side
    if (typeof window !== "undefined") {
      initFastboard();
    }

    return () => {
      mounted = false;
      if (app) {
        app.destroy();
      }
    };
  }, [whiteboardInstance, videoRoomInfo, user]);

  const loclUser = studentLocalUser || localUser;
  const others = studentRemoteUsers || remoteUsers;

  return (
    <div className="h-full w-full flex flex-col">
      {/* Top row with other participants */}

      <div className="flex w-full overflow-x-auto gap-2 p-2  rounded-lg mb-2 min-h-[196px]">
        {[loclUser, ...others].map((item) => (
          <div key={item?.uid} className="flex-shrink-0 w-40 h-24 md:w-48 md:h-28">
            <VideoTile
              videoTrack={item?.videoTrack as IRemoteVideoTrack}
              audioTrack={item?.audioTrack as IRemoteAudioTrack}
              userName={
                item?.uid === localUser?.uid
                  ? `${user?.firstName} ${user?.lastName} - You`
                  : `${getLiveUserInfo(item?.uid.toString())?.firstName} ${getLiveUserInfo(item?.uid.toString())?.lastName} ${getLiveUserInfo(item?.uid.toString())?.userType === "teacher" ? "- Teacher" : ""}`
              }
              isLocal={item?.uid === localUser?.uid}
              isVideoEnabled={!!item?.videoTrack}
              isAudioEnabled={!!item?.audioTrack}
              isScreenShare={false}
            />
          </div>
        ))}
      </div>
      <div className="flex-1 border  min-h-[400px]" id="whiteboard" ref={containerRef}></div>
    </div>
  );
};

export default Whiteboard;
