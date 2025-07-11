import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { TEACHER_GET_VIRTUAL_CLASSROOM_TOKEN } from "@/hooks/graphql/mutations/teacher/virtualClass/mutations";
import { GET_PARTICIPANT_USER_INFO } from "@/hooks/graphql/queries/virtualClass";
import useUserInfo from "@/hooks/useUserInfo";
import { getLiveUserInfo } from "@/lib/utils";
import { useVirtualClass } from "@/provider/VirtualClassProvider";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { useLazyQuery, useMutation } from "@apollo/client";
import { IAgoraRTCRemoteUser } from "agora-rtc-sdk-ng";
import AgoraRTM from "agora-rtm-sdk";
import { Microphone, MicrophoneSlash, Video, VideoSlash } from "iconsax-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import RescheduleClass from "./RescheduleClass";
import VideoClass from "./VideoClass";

const { RTM } = AgoraRTM;

const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;

// Display notification messages
const showNotification = (title: string, message: string, type: "success" | "error" | "info" = "info") => {
  if (type === "success") {
    toast.success(title, { description: message });
  } else if (type === "error") {
    toast.error(title, { description: message });
  } else {
    toast(title, { description: message });
  }
};

const LiveClass = () => {
  const [isJoining, setIsJoining] = useState(false);
  const { chatClient, handleChatLogin, chatRoomId, client, setClient, agoraRTC: AgoraRTC } = useVirtualClass();

  const {
    roomInfo,
    isVirtualClass,
    setIsVirtualClass,
    localTracks,
    setLocalTracks,
    setLocalUser,
    setRemoteUsers,
    remoteUsers,
    localUserControls: { isAudioEnabled, isScreenSharing, isVideoEnabled },
    toggleAudio,
    toggleVideo,
    leave,
    setRTMClient,
    RTMClient,
    setMessagingChannelName,
    videoRoomInfo,
    setVideoRoomInfo,
  } = useLiveClassStore();

  const [getVirtualClassTokens, { loading: isGettingVirtualClassTokens }] = useMutation(TEACHER_GET_VIRTUAL_CLASSROOM_TOKEN, {
    onCompleted: (data) => {
      toast.success(data.teacher_getVirtualClassroomToken.message);
      setVideoRoomInfo({
        chatToken: data?.teacher_getVirtualClassroomToken.data.chatToken,
        chatroomUUID: data?.teacher_getVirtualClassroomToken.data.virtualClassroom.chatroomUUID || "",
        roomUUID: data?.teacher_getVirtualClassroomToken.data.roomUUID,
        signalToken: data?.teacher_getVirtualClassroomToken.data.signalToken,
        token: data?.teacher_getVirtualClassroomToken.data.token,
        userId: data?.teacher_getVirtualClassroomToken.data.userId,
        whiteboardToken: data?.teacher_getVirtualClassroomToken.data.whiteboardToken,
        whiteboardRoomUUID: data?.teacher_getVirtualClassroomToken.data.virtualClassroom.whiteboardRoomUUID,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [loadUserInfo, { data, loading, error }] = useLazyQuery(GET_PARTICIPANT_USER_INFO);
  const user = useUserInfo();
  const uid = videoRoomInfo?.userId || "";

  // TODO: uncomment
  const msChannelName = videoRoomInfo?.roomUUID || "";
  const chatRoomUserToken = videoRoomInfo?.chatToken || "";

  const videoRef = useRef<HTMLDivElement>(null);
  const [rescheduleClass, setRescheduleClass] = React.useState(false);

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (roomInfo.periodId && !hasInitialized.current) {
      hasInitialized.current = true;
      getVirtualClassTokens({
        variables: {
          input: {
            periodId: roomInfo.periodId,
          },
        },
      });
    }
  }, [roomInfo?.periodId]);

  // Update handleUserPublished to only update media status
  const handleUserPublished = useCallback(
    async (user: IAgoraRTCRemoteUser, mediaType: "audio" | "video") => {
      console.log("THIS IS USER PUBLISHED,", user, remoteUsers);
      try {
        const result = await client.subscribe(user, mediaType);
        console.log({ result });

        const updatedUsers = remoteUsers.map((u) =>
          u.uid === user.uid ? { ...u, [mediaType === "audio" ? "hasAudio" : "hasVideo"]: true } : u,
        );

        // If user doesn't exist in the array, add them
        if (!remoteUsers.some((u) => u.uid === user.uid)) {
          const response = await loadUserInfo({ variables: { userId: Number(user.uid) } });

          updatedUsers.push({
            uid: user.uid,
            name: `${response?.data?.getVirtualClassroomUserInfo?.user?.firstName || "User"} ${response?.data?.getVirtualClassroomUserInfo?.user?.lastName || user.uid}`,
            // name: String(user.uid).includes("teacher") ? "Teacher" : `User ${user.uid}`,
            hasAudio: mediaType === "audio",
            hasVideo: mediaType === "video",
            videoTrack: user.videoTrack,
            audioTrack: user.audioTrack,
          });
        }

        setRemoteUsers(updatedUsers);

        if (String(user.uid).includes("teacher")) {
          showNotification("Teacher Connected", "Teacher media is now available", "success");
        }
      } catch (error) {
        console.error("Error subscribing to user:", error);
      }
    },
    [client, remoteUsers, setRemoteUsers],
  );

  // Update handleUserUnpublished to only update media status
  const handleUserUnpublished = useCallback(
    async (user: IAgoraRTCRemoteUser, mediaType: "audio" | "video") => {
      try {
        const result = await client.subscribe(user, mediaType);
        const updatedUsers = remoteUsers.map((u) =>
          u.uid === user.uid ? { ...u, [mediaType === "audio" ? "hasAudio" : "hasVideo"]: true } : u,
        );
        // If user doesn't exist in the array, add them
        if (!remoteUsers.some((u) => u.uid === user.uid)) {
          const response = await loadUserInfo({ variables: { userId: Number(user.uid) } });
          updatedUsers.push({
            uid: user.uid,
            name: `${response?.data?.getVirtualClassroomUserInfo?.user?.firstName || "User"} ${response?.data?.getVirtualClassroomUserInfo?.user?.lastName || user.uid}`,
            hasAudio: mediaType === "audio",
            hasVideo: mediaType === "video",
            videoTrack: user.videoTrack,
            audioTrack: user.audioTrack,
          });
        }

        setRemoteUsers(updatedUsers);

        if (String(user.uid).includes("teacher")) {
          showNotification("Teacher Connected", "Teacher media is now available", "success");
        }
      } catch (error) {
        console.error("Error subscribing to user:", error);
      }
    },
    [remoteUsers, setRemoteUsers],
  );

  const handleUserJoined = useCallback(
    async (user: IAgoraRTCRemoteUser) => {
      console.log("USER JOINED CHAT:", user);
      const response = await loadUserInfo({ variables: { userId: Number(user.uid) } });
      if (!remoteUsers.some((u) => u.uid === user.uid)) {
        console.log("NEW JOINING INFO", data?.getVirtualClassroomUserInfo, { response });
        const newJoining = {
          uid: user.uid,
          name: `${response?.data?.getVirtualClassroomUserInfo?.user?.firstName || "user"} ${response?.data?.getVirtualClassroomUserInfo?.user?.lastName || ""}`,
          hasAudio: isAudioEnabled,
          hasVideo: isVideoEnabled,
          isLocal: false,
          videoTrack: user.videoTrack,
          audioTrack: user.audioTrack,
        };
        setRemoteUsers([...remoteUsers, newJoining]);
        // setParticipantCount((prev) => prev + 1);
      }
      showNotification(
        "User Joined",
        `${getLiveUserInfo(user.uid.toString())?.firstName || ""} ${getLiveUserInfo(user.uid.toString())?.lastName || ""} joined the class`,
        "success",
      );
    },
    [remoteUsers, setRemoteUsers],
  );

  const handleUserLeft = useCallback(
    (user: IAgoraRTCRemoteUser) => {
      console.log("USER LEFT CHAT:", user);
      if (!remoteUsers.some((u) => u.uid === user.uid)) {
        setRemoteUsers(remoteUsers.filter((u) => u.uid !== user.uid));
      }
      showNotification(
        "User left",
        `${getLiveUserInfo(user.uid.toString())?.firstName || ""} ${getLiveUserInfo(user.uid.toString())?.lastName || ""} left the class`,
        "success",
      );
    },
    [remoteUsers, setRemoteUsers],
  );

  // Add RTC Event Listeners
  useEffect(() => {
    if (!client || !appId || !user || !videoRoomInfo.userId) {
      // console.log("COULD NOT FIND EITHER CLIENT, APPID or User", client, appId, user);
      return;
    }
    client.on("user-published", handleUserPublished);
    client.on("user-unpublished", handleUserUnpublished);
    client.on("user-joined", handleUserJoined);
    client.on("user-left", handleUserLeft);

    if (typeof window !== "undefined") {
      initAudioVideo();
      initializeRTM();
    }

    return () => {
      client.off("user-published", handleUserPublished);
      client.off("user-unpublished", handleUserUnpublished);
      client.off("user-joined", handleUserJoined);
      client.off("user-left", handleUserLeft);

      const cleanup = async () => {
        try {
          setIsVirtualClass(false);

          if (localTracks.audioTrack) {
            await client.unpublish(localTracks.audioTrack);
            localTracks.audioTrack.close();
          }

          if (localTracks.videoTrack) {
            await client.unpublish(localTracks.videoTrack);
            localTracks.videoTrack.close();
          }

          await client.leave();

          if (RTMClient) {
            await RTMClient.unsubscribe(msChannelName);
            await RTMClient.logout();
          }
          disbandChat();
          console.log("Left Agora channel and cleaned up resources");
        } catch (error) {
          console.error("Error during cleanup:", error);
        }
      };

      cleanup();
    };
  }, [client, appId, user, videoRoomInfo]);

  // Play local video track when available
  useEffect(() => {
    if (localTracks.videoTrack && videoRef.current) {
      localTracks.videoTrack.play(videoRef.current);
      return () => {
        if (localTracks.videoTrack) {
          localTracks.videoTrack.stop();
        }
      };
    }
  }, [localTracks.videoTrack]);

  async function initAudioVideo() {
    try {
      if (!appId) {
        throw new Error("Agora App ID is not defined");
      }
      const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
      const videoTrack = await AgoraRTC.createCameraVideoTrack();

      setLocalTracks({
        videoTrack,
        audioTrack,
        screenTrack: null,
      });

      setLocalUser({
        uid: videoRoomInfo.userId || "anonymous",
        audioTrack,
        videoTrack,
        hasAudio: audioTrack.enabled,
        hasVideo: videoTrack.enabled,
        isLocal: true,
        name: `${user?.firstName || ""} ${user?.lastName || ""}`,
      });
    } catch (error) {
      showNotification("Error", "Failed to initialize audio/video tracks", "error");
    }
  }

  async function initAgoraRTC() {
    try {
      if (!appId) {
        throw new Error("Agora App ID is not defined");
      }
      if (!videoRoomInfo?.roomUUID && !videoRoomInfo.token) {
        toast.error("Video Id and token not found");
        return;
      }

      await client.join(appId, videoRoomInfo?.roomUUID || "", videoRoomInfo?.token || "", uid);
      setClient(client);
      console.log({ client });

      if (!localTracks.audioTrack || !localTracks.videoTrack) {
        throw new Error("Local tracks not initialized");
      }

      // Publish tracks based on current settings
      const tracksToPublish = [];

      if (isAudioEnabled && localTracks.audioTrack) {
        tracksToPublish.push(localTracks.audioTrack);
      }

      if (isVideoEnabled && localTracks.videoTrack) {
        tracksToPublish.push(localTracks.videoTrack);
      }

      if (tracksToPublish.length > 0) {
        await client.publish(tracksToPublish);
      }
    } catch (error) {
      console.error("Error initializing RTC:", error);
    }
  }

  async function initializeRTM() {
    try {
      console.log("calling RTM init");
      const userId = `${user?.firstName?.toLowerCase()}_${user?.lastName?.toLowerCase()}`;
      console.log("init Video room", videoRoomInfo);
      const rtmClient = new RTM(appId, videoRoomInfo?.userId);
      console.log("RTMClient created successfully", rtmClient);
      setRTMClient(rtmClient);
      // Set up RTM event listeners
      rtmClient.addEventListener("message", (event: any) => {
        try {
          const messageStr = typeof event.message === "string" ? event.message : new TextDecoder().decode(event.message);
          const parsedMessage = JSON.parse(messageStr);
          const messageData = JSON.parse(parsedMessage.text);

          // Handle control messages
          if (parsedMessage.messageType === "ACTION" && messageData.type === "control") {
            if (messageData.action === "handRaised") {
              showNotification("Hand raised", `${messageData.user} raised their hand`, "info");
              return;
            }

            if (messageData.action === "handLowered") {
              showNotification("Hand lowered", `${messageData.user} lowered their hand`, "info");
              return;
            }

            if (messageData.action === "classStarted") {
              // setClassStarted(true);
              showNotification("Class Started", `${messageData.teacherName || "Teacher"} has started the class`, "success");
            } else if (messageData.action === "classEnded") {
              showNotification("Class Ended", "The teacher has ended the class", "info");
              setTimeout(() => {
                leave();
                window.location.href = "/teacher/dashboard";
              }, 3000);
            }
          }
        } catch (error) {
          console.error("Error parsing message:", error);
        }
      });

      rtmClient.addEventListener("presence", (event: any) => {
        console.log("PRESENCE EVENT,", event);
        if (event.eventType === "SNAPSHOT") {
          showNotification("Connected", "You have joined the room", "success");
        } else if (event.eventType === "REMOTE_JOIN") {
          // Add new user to the room
          console.log("REMOTE PRESENCE EVENT,", event);

          if (event.publisher.includes("teacher")) {
            showNotification("Teacher Joined", "The teacher has joined the class", "success");
          } else {
            showNotification("Student Joined", `${event.publisher} has joined the waiting room`, "info");
          }
        } else if (event.eventType === "REMOTE_LEAVE") {
          // Remove user from the room
          // setRemoteUsers(remoteUsers.filter((u) => u.uid !== event.publisher));

          if (event.publisher.includes("teacher")) {
            showNotification("Teacher Left", "The teacher has left the class", "info");
          } else {
            showNotification("Student Left", `${event.publisher} has left the waiting room`, "info");
          }
        }
      });

      rtmClient.addEventListener("status", (event: any) => {
        console.log("RTM status changed:", event);
      });
    } catch (error: any) {
      console.error("Error initializing RTM:", error);
      showNotification("RTM Error", error?.message || "Failed to initialize RTM", error);
    }
  }
  // join messaging channel
  async function joinChannel() {
    try {
      const token = videoRoomInfo.signalToken;
      if (!token) throw Error("Invalid token, Failed to join channel");

      await RTMClient.login({ token });
      await RTMClient.subscribe(msChannelName);

      setMessagingChannelName(msChannelName);
    } catch (error: any) {
      console.error("Error joining RTM:", error);
      showNotification("RTM JOIN ERROR", error?.message || "Failed to join RTM", "error");
    }
  }

  function disbandChat() {
    chatClient
      ?.destroyChatRoom({
        chatRoomId: chatRoomId,
        token: chatRoomUserToken,
      })
      .then((res: any) => console.log(res));
  }

  async function startClass() {
    try {
      setIsJoining(true);
      await initAgoraRTC();
      await joinChannel();
      handleChatLogin(chatRoomUserToken);
      setIsVirtualClass(true);
    } catch (error) {
      console.log(error);
    } finally {
      setIsJoining(false);
    }
  }

  if (isVirtualClass) {
    return <VideoClass />;
  }
  return (
    <div className="flex w-full gap-6">
      <div className="rounded-lg min-h-[65vh] bg-[#000]/40 relative  w-full flex flex-col basis-9/12" ref={videoRef}>
        <div className="absolute flex flex-col z-40 inset-0 ">
          <div className="flex flex-col m-auto text-white space-y-6 max-w-[301px] w-full">
            <p className="font-bold text-center text-[32px]">Camera is {isVideoEnabled ? "on" : "off"}</p>
            <div className="flex justify-center gap-2.5">
              {/* <Button
                className="border-white border h-auto bg-transparent"
                onClick={() => setRescheduleClass(true)}
                disabled={isJoining}
              >
                <Calendar2 size={16} color="white" /> Reschedule Class
              </Button> */}
              <Button
                className="border border-white h-auto bg-white text-primary-blue-300"
                disabled={isJoining || isGettingVirtualClassTokens || !videoRoomInfo.roomUUID}
                onClick={startClass}
              >
                <Video size={16} color="#094989" /> {isJoining ? "Starting" : "Start Class"}
              </Button>
            </div>
            {/* <Button onClick={sendTestMessage}>Test message</Button> */}
            {/* <div className="flex px-4 py-2 items-center rounded-lg gap-2.5 bg-black">
              <div className="space-y-0.5 gap-3 items-center">
                <p className="font-medium text-sm">Mark Attendance</p>
                <p className="font-medium text-[10px] tracking-[0%] ">
                  Track and manage student participation seamlessly in your virtual classroom.
                </p>
              </div>
              <Switch className="data-[state=checked]:bg-success-green" />
            </div> */}
            <div className="flex gap-6">
              <div className="basis-1/2">
                <p className="font-medium text-[10px] text-white mb-2">Start Time</p>
                <Input type="time" className="bg-black text-white rounded-lg" readOnly value={roomInfo?.startTime || ""} />
              </div>
              <div className="basis-1/2">
                <p className="font-medium text-[10px] text-white mb-2">End Time</p>
                <Input type="time" className="bg-black text-white rounded-lg" readOnly value={roomInfo?.endTime || ""} />
              </div>
            </div>
          </div>

          {/* button controls */}
          <div className="bg-black mt-auto flex justify-center py-4 gap-12 rounded-b-lg">
            <Button onClick={(e) => toggleAudio(e, client)} className="p-3 size-12 rounded-full border-[0.5px] border-white">
              {isAudioEnabled ? <Microphone size={24} color="white" /> : <MicrophoneSlash size={24} color="white" />}
            </Button>
            <Button
              onClick={(e) => {
                toggleVideo(e, client);
              }}
              className="p-3 size-12 rounded-full border-[0.5px] border-white"
            >
              {isVideoEnabled ? <Video size={24} color="white" /> : <VideoSlash size={24} color="white" />}
            </Button>
          </div>
        </div>
      </div>

      {rescheduleClass && (
        <div className="basis-3/12">
          <RescheduleClass />
        </div>
      )}
    </div>
  );
};

export default LiveClass;
