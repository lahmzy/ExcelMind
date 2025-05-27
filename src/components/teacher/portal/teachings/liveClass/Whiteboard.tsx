"use client";

import useUserInfo from "@/hooks/useUserInfo";
import { useLiveClassStore as useStudentLiveClassStore } from "@/store/student-live-class-store";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { IRemoteAudioTrack, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import VideoTile from "./VideoTile";

const whiteboardResults = {
  uuid: "6d7abbc039b111f09949d1b0d0c623f5",
  teamUUID: "dd3WUBWNEfCa-0PUNpTmGw",
  appUUID: "BukuriWkR8YhHA",
  isRecord: false,
  isBan: false,
  createdAt: "2025-05-25T21:44:25.740Z",
  limit: 0,
  roomToken:
    "NETLESSROOM_YWs9UTNhQnI3X1VKSmI4Mm53biZub25jZT0xNzQ4MjEwMzE3MDc2MDAmcm9sZT0wJnNpZz03MTgzNTFjNmE2MTNjMzJlOTczYWE3YzllZmYyZjkzZmU4YWZiYzQ2MzA2Y2I4NWIyYTQ2Y2M2MWYyMjkwNjc4JnV1aWQ9NmQ3YWJiYzAzOWIxMTFmMDk5NDlkMWIwZDBjNjIzZjU",
};

const Whiteboard = () => {
  const { remoteUsers, localUser, setWhiteboardRoom, setWhiteboardInstance, sendMessage } = useLiveClassStore();

  const { remoteUsers: studentRemoteUsers, localUser: studentLocalUser } = useStudentLiveClassStore();
  const user = useUserInfo();

  const [whiteWebSdkInstance, setWhiteWebSdkInstance] = useState<any>(null);

  useEffect(() => {
    let mounted = true;

    const initializeWhiteboard = async () => {
      console.log("calling", user?.userId?.split("-").join(""));
      try {
        // if (mounted) {
        const WhiteWebSdk = window.WhiteWebSdk;
        // if (!WhiteWebSdk) {
        //   throw new Error("WhiteWebSdk not found. Script might not have loaded correctly.");
        // }
        console.log({ WhiteWebSdk });

        const sdk = new WhiteWebSdk({
          appIdentifier: "dd3WUBWNEfCa-0PUNpTmGw/BukuriWkR8YhHA",
          region: "us-sv",
          preloadDynamicPPT: false,
        });

        console.log({ sdk });
        setWhiteWebSdkInstance(sdk);
        setWhiteboardInstance(sdk);

        if (!sdk || !user) return;

        try {
          const joinRoomParams = {
            uuid: whiteboardResults.uuid,
            uid: user?.userId.split("-").join(""),
            roomToken: whiteboardResults.roomToken,
          };
          // const joinRoomParams = {
          //   uuid: "805a80502de911f09949d1b0d0c623f5",
          //   uid: "user uid",
          //   roomToken:
          //     "NETLESSROOM_YWs9UTNhQnI3X1VKSmI4Mm53biZub25jZT0xNzQ2OTE0NDg3MDg1MDAmcm9sZT0wJnNpZz1iOTBlOWYzN2Y1YTU3ZGZlMzBlY2UxNDU0OTIyMDU2MDBjNjQ1Y2FkNzE3YTNmNjdmMDA5NTI5ZmVjZDg1YjM2JnV1aWQ9ODA1YTgwNTAyZGU5MTFmMDk5NDlkMWIwZDBjNjIzZjU",
          // };

          const roomInstance = await sdk.joinRoom(joinRoomParams);
          roomInstance.bindHtmlElement(document.getElementById("whiteboard") as HTMLDivElement);
          roomInstance.setMemberState({
            currentApplianceName: "rectangle",
            strokeColor: [255, 182, 193],
            strokeWidth: 12,
          });

          setWhiteboardRoom(roomInstance);

          if (user?.role !== "student") {
            console.log("running messaging");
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
        // }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log("Error initializing WhiteWebSDK:", errorMessage);
        console.log("Error initializing WhiteWebSDK:", error);
      }
    };
    initializeWhiteboard();
    return () => {
      mounted = false;
    };
  }, [user]);

  // async function sendMessage(message: string) {
  //   await RTMClient.publish(
  //     msChannelName,
  //     JSON.stringify({
  //       text: JSON.stringify({
  //         type: "studentJoined",
  //         studentName: user?.firstName || "Student",
  //         studentId: uid,
  //       }),
  //       messageType: "ACTION",
  //     }),
  //   );
  // }

  const loclUser = studentLocalUser || localUser;
  const others = studentRemoteUsers || remoteUsers;

  return (
    <div className="h-full w-full flex flex-col">
      {/* Top row with other participants */}

      <div className="flex w-full overflow-x-auto gap-2 p-2  rounded-lg mb-2 min-h-[196px]">
        {[loclUser, ...others].map((user) => (
          <div key={user?.uid} className="flex-shrink-0 w-40 h-24 md:w-48 md:h-28">
            <VideoTile
              videoTrack={user?.videoTrack as IRemoteVideoTrack}
              audioTrack={user?.audioTrack as IRemoteAudioTrack}
              userName={`User ${user?.uid}`}
              isLocal={false}
              isVideoEnabled={!!user?.videoTrack}
              isAudioEnabled={!!user?.audioTrack}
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
