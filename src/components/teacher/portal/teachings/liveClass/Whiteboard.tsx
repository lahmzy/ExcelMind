"use client";

import useUserInfo from "@/hooks/useUserInfo";
import { getLiveUserInfo } from "@/lib/utils";
import { useLiveClassStore as useStudentLiveClassStore } from "@/store/student-live-class-store";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import VideoTile from "./VideoTile";

// const whiteboardResults = {
//   uuid: "53a62850345811f09949d1b0d0c623f5",
//   teamUUID: "dd3WUBWNEfCa-0PUNpTmGw",
//   appUUID: "BukuriWkR8YhHA",
//   isRecord: false,
//   isBan: false,
//   createdAt: "2025-05-25T21:44:25.740Z",
//   limit: 0,
//   roomToken:
//     "NETLESSROOM_YWs9UTNhQnI3X1VKSmI4Mm53biZleHBpcmVBdD0xNzQ4NDk1MjE3OTYxJm5vbmNlPTE3NDg0OTE2MTc5NjEwMCZyb2xlPTAmc2lnPTMwMTExZGEyZTVkZDZlMGE3MzY2NzBkY2Y5MjI0YjM4NTNiZTg2ZWEwYjA3MGQwMDAyZDNhM2U5OWMxMzNjNjImdXVpZD01M2E2Mjg1MDM0NTgxMWYwOTk0OWQxYjBkMGM2MjNmNQ",
// };

const Whiteboard = () => {
  const { remoteUsers, localUser, videoRoomInfo, whiteboardInstance, sendMessage, setWhiteboardRoom } = useLiveClassStore();

  const {
    remoteUsers: studentRemoteUsers,
    localUser: studentLocalUser,
    videoRoomInfo: studentVideoRoomInfo,
  } = useStudentLiveClassStore();

  const user = useUserInfo();

  console.log({ videoRoomInfo });
  // useEffect(() => {
  //   let mounted = true;
  //   if (typeof window !== "undefined") {
  //     if (mounted) {
  //       const initializeWhiteboard = async () => {
  //         try {
  //           // if (mounted) {
  //           const WhiteWebSdk = window.WhiteWebSdk;
  //           // if (!WhiteWebSdk) {
  //           //   throw new Error("WhiteWebSdk not found. Script might not have loaded correctly.");
  //           // }
  //           console.log({ WhiteWebSdk });

  //           const sdk = new WhiteWebSdk({
  //             appIdentifier: "dd3WUBWNEfCa-0PUNpTmGw/BukuriWkR8YhHA",
  //             region: "us-sv",
  //             preloadDynamicPPT: false,
  //           });

  //           // setWhiteWebSdkInstance(sdk);
  //           setWhiteboardInstance(sdk);

  //           if (!sdk || !user) return;

  //           try {
  //             const uid = `${user?.firstName?.toLowerCase() || ""}_${user?.lastName?.toLowerCase() || ""}`;

  //             const joinRoomParams = {
  //               uuid: videoRoomInfo.whiteboardRoomUUID,
  //               uid,
  //               roomToken: videoRoomInfo.whiteboardToken,
  //             };

  //             const roomInstance = await sdk.joinRoom(joinRoomParams);
  //             roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
  //             roomInstance.setMemberState({
  //               currentApplianceName: "rectangle",
  //               strokeColor: [255, 182, 193],
  //               strokeWidth: 12,
  //             });

  //             setWhiteboardRoom(roomInstance);

  //             if (user?.role !== "student") {
  //               sendMessage(
  //                 JSON.stringify({
  //                   text: JSON.stringify({
  //                     type: "whiteboardActive",
  //                   }),
  //                   messageType: "ACTION",
  //                 }),
  //               );
  //             }
  //           } catch (err) {
  //             const errorMessage = err instanceof Error ? err.message : String(err);
  //             toast.error(`WhiteWebSdk ${errorMessage}`);
  //             console.error("Failed to join whiteboard room:", err);
  //           }
  //           // }
  //         } catch (error) {
  //           const errorMessage = error instanceof Error ? error.message : String(error);
  //           console.log("Error initializing WhiteWebSDK:", errorMessage);
  //           console.log("Error initializing WhiteWebSDK:", error);
  //         }
  //       };
  //       initializeWhiteboard();
  //     }
  //   }
  //   return () => {
  //     mounted = false;
  //   };
  // }, [user]);

  useEffect(() => {
    console.log({ whiteboardInstance });
    async function joinWhiteboard() {
      try {
        const uid = `${user?.firstName?.toLowerCase() || ""}_${user?.lastName?.toLowerCase() || ""}`;

        const joinRoomParams = {
          uuid: user?.role !== "student" ? videoRoomInfo.whiteboardRoomUUID : studentVideoRoomInfo?.whiteboardRoomUUID,
          uid,
          roomToken: user?.role !== "student" ? videoRoomInfo.whiteboardToken : studentVideoRoomInfo?.whiteboardToken,
        };

        console.log({ joinRoomParams });

        const roomInstance = await whiteboardInstance.joinRoom(joinRoomParams);
        roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
        roomInstance.setMemberState({
          currentApplianceName: "rectangle",
          strokeColor: [255, 182, 193],
          strokeWidth: 12,
        });

        setWhiteboardRoom(roomInstance);

        if (user?.role !== "student") {
          sendMessage(
            JSON.stringify({
              text: JSON.stringify({
                type: "whiteboardActive",
              }),
              messageType: "ACTION",
            }),
          );
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : String(err);
        toast.error(`WhiteWebSdk ${errorMessage}`);
        console.error("Failed to join whiteboard room:", err);
      }
    }
    if (whiteboardInstance && user?.firstName) {
      console.log("joining whiteboard");
      joinWhiteboard();
    } else {
      if (user?.role !== "student") {
        const initializeWhiteboard = async () => {
          try {
            const WhiteWebSdk = window.WhiteWebSdk;
            if (!WhiteWebSdk) throw new Error("WhiteWebSdk not found");

            const sdk = new WhiteWebSdk({
              appIdentifier: "dd3WUBWNEfCa-0PUNpTmGw/BukuriWkR8YhHA",
              region: "us-sv",
              preloadDynamicPPT: false,
            });
            const uid = `${user?.firstName?.toLowerCase() || ""}_${user?.lastName?.toLowerCase() || ""}`;

            const joinRoomParams = {
              uuid: user?.role !== "student" ? videoRoomInfo.whiteboardRoomUUID : studentVideoRoomInfo?.whiteboardRoomUUID,
              uid,
              roomToken: user?.role !== "student" ? videoRoomInfo.whiteboardToken : studentVideoRoomInfo?.whiteboardToken,
            };

            const roomInstance = await sdk.joinRoom(joinRoomParams);
            roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
            roomInstance.setMemberState({
              currentApplianceName: "rectangle",
              strokeColor: [255, 182, 193],
              strokeWidth: 12,
            });

            setWhiteboardRoom(roomInstance);

            if (user?.role !== "student") {
              sendMessage(
                JSON.stringify({
                  text: JSON.stringify({
                    type: "whiteboardActive",
                  }),
                  messageType: "ACTION",
                }),
              );
            }
          } catch (err) {
            console.error("Whiteboard initialization error:", err);
            const errorMessage = err instanceof Error ? err.message : String(err);
            toast.error(`WhiteWebSdk ${errorMessage}`);
            console.error("Failed to join whiteboard room:", err);
          }
        };

        initializeWhiteboard();
      }
    }
  }, [whiteboardInstance, user]);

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
      <div className="flex-1 border  min-h-[400px]" id="whiteboard"></div>
    </div>
  );
};

export default Whiteboard;
