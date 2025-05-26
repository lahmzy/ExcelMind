"use client";

import { client } from "@/components/teacher/portal/teachings/liveClass/LiveClass";
import { Button } from "@/components/ui/button";
import useUserInfo from "@/hooks/useUserInfo";
import { useLiveClassStore } from "@/store/student-live-class-store";
import AgoraRTC, { IAgoraRTCRemoteUser } from "agora-rtc-sdk-ng";
import AgoraRTM from "agora-rtm-sdk";
import { Microphone, MicrophoneSlash, User, Video, VideoSlash } from "iconsax-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import VirtualClass from "./VirtualClass";

// export const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

const { RTM } = AgoraRTM;

// Add interface for user status
interface UserStatus {
  uid: string | number;
  name: string;
  hasAudio: boolean;
  hasVideo: boolean;
  isLocal: boolean;
}

interface RemoteUser {
  uid: string | number;
  name: string;
  hasAudio: boolean;
  hasVideo: boolean;
  isLocal: boolean;
}

const userId = "36f1d3c97d764a26b80e9fa9771600ac";
const token =
  "007eJxSYDDXKty3jrWWN+B8kFmkRI7GwWcBRqrZUpur65nt3xWw71NgSDY0szA1srQwNDA2NjEyNEhKSzJOSkw1NjI2SzE2TzVfPM04w2ECE8MFlgeMTAyMDCAM4rOASU4G54zEkvii/PxcBQZjszTDFONkS/MUczOTRCOzJAuDVMu0REtzc0MzA4PEZJBWiGbCagEBAAD//yG+MLo=";
const rtcToken = "";

const WaitingRoom = () => {
  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID;
  const videoRef = useRef<HTMLDivElement>(null);
  const user = useUserInfo();
  const [isJoining, setIsJoining] = useState(false);
  const [teacherPresent, setTeacherPresent] = useState(false);
  const [classStarted, setClassStarted] = useState(false);
  // const [usersInRoom, setUsersInRoom] = useState<UserStatus[]>([]);

  const uid = user?.userId || "";
  const msChannelName = "Chat_room";

  const {
    isVirtualClass,
    setIsVirtualClass,
    localTracks,
    localUser,
    setLocalTracks,
    setLocalUser,
    isJoiningMeeting,
    setIsJoiningMeeting,
    setRemoteUsers,
    remoteUsers,
    localUserControls: { isAudioEnabled, isScreenSharing, isVideoEnabled },
    setLocalUserControls,
    toggleAudio,
    toggleVideo,
    leave,
    setRTMClient,
    RTMClient,
    setWhiteboard,
  } = useLiveClassStore();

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
        uid: uid.toString(),
        audioTrack,
        videoTrack,
        hasAudio: audioTrack.enabled,
        hasVideo: videoTrack.enabled,
        isLocal: true,
      });
    } catch (error) {
      showNotification("Error", "Failed to initialize audio/video tracks", "error");
    }
  }
  // Initialize Agora RTC client
  const initializeRTC = async () => {
    try {
      if (!appId) {
        throw new Error("Agora App ID is not provided");
      }

      // TODO: Replace with your token server implementation

      await client.join(appId, "Ikoto", token, uid);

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
    } catch (error: any) {
      console.error("Error initializing RTC:", error);
      showNotification("Connection Error", error?.message || "Failed to initialize RTC", "error");
      throw error;
    }
  };

  // Initialize Agora RTM client
  const initializeRTM = async () => {
    try {
      // TODO: Replace with your token server implementation

      const rtmClient = new RTM(appId, userId);
      setRTMClient(rtmClient);

      // Set up RTM event listeners
      rtmClient.addEventListener("message", (event) => {
        console.log("Message received:", event);

        try {
          const messageStr = typeof event.message === "string" ? event.message : new TextDecoder().decode(event.message);
          const parsedMessage = JSON.parse(messageStr);
          const messageData = JSON.parse(parsedMessage.text);

          // Handle control messages
          if (parsedMessage.messageType === "ACTION") {
            if (messageData.type === "control") {
              if (messageData.action === "classStarted") {
                setClassStarted(true);
                showNotification("Class Started", `${messageData.teacherName || "Teacher"} has started the class`, "success");
              } else if (messageData.action === "classEnded") {
                showNotification("Class Ended", "The teacher has ended the class", "info");
                setTimeout(() => {
                  leave();
                  window.location.href = "/student/dashboard";
                }, 3000);
              }
              return;
            }
            if (messageData.type === "whiteboardActive") {
              setWhiteboard({ showWhiteboard: true });
            }
          }
        } catch (error) {
          console.error("Error parsing message:", error);
        }
      });

      rtmClient.addEventListener("presence", (event) => {
        console.log("PRESENCE EVENT,", event);
        if (event.eventType === "SNAPSHOT") {
          // Initial snapshot of all users in the room
          const initialUsers = [
            {
              uid: uid,
              name: user?.firstName || "You",
              hasAudio: isAudioEnabled,
              hasVideo: isVideoEnabled,
              isLocal: true,
            },
          ];
          setLocalUser(initialUsers[0]);
          showNotification("Connected", "You have joined the waiting room", "success");
        } else if (event.eventType === "REMOTE_JOIN") {
          // Add new user to the room
          console.log("REMOTE PRESENCE EVENT,", event);

          // setRemoteUsers([
          //   ...remoteUsers,
          //   {
          //     uid: event.publisher,
          //     name: event.publisher.includes("teacher") ? "Teacher" : `User ${event.publisher}`,
          //     hasAudio: false,
          //     hasVideo: false,
          //     // isLocal: false,
          //   },
          // ]);

          if (event.publisher.includes("teacher")) {
            setTeacherPresent(true);
            showNotification("Teacher Joined", "The teacher has joined the class", "success");
          } else {
            showNotification("Student Joined", `${event.publisher} has joined the waiting room`, "info");
          }
        } else if (event.eventType === "REMOTE_LEAVE") {
          // Remove user from the room
          // setRemoteUsers(remoteUsers.filter((u) => u.uid !== event.publisher));

          if (event.publisher.includes("teacher")) {
            setTeacherPresent(false);
            showNotification("Teacher Left", "The teacher has left the class", "info");
          } else {
            showNotification("Student Left", `${event.publisher} has left the waiting room`, "info");
          }
        }
      });

      rtmClient.addEventListener("status", (event) => {
        console.log("RTM status changed:", event);
      });
    } catch (error: any) {
      console.error("Error initializing RTM:", error);
      showNotification("Chat Error", error?.message || "Failed to initialize RTM", "error");
      throw error;
    }
  };

  console.log({ clientRemoteUsers: client.remoteUsers });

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
          updatedUsers.push({
            uid: user.uid,
            name: String(user.uid).includes("teacher") ? "Teacher" : `User ${user.uid}`,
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
        console.log({ result });

        const updatedUsers = remoteUsers.map((u) =>
          u.uid === user.uid ? { ...u, [mediaType === "audio" ? "hasAudio" : "hasVideo"]: true } : u,
        );

        // If user doesn't exist in the array, add them
        if (!remoteUsers.some((u) => u.uid === user.uid)) {
          updatedUsers.push({
            uid: user.uid,
            name: String(user.uid).includes("teacher") ? "Teacher" : `User ${user.uid}`,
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

  // Remove handleUserLeft since we handle user removal in RTM presence events
  const handleUserLeft = useCallback((user: IAgoraRTCRemoteUser) => {
    console.log("User left:", user.uid);
  }, []);

  const handleUserJoined = useCallback(
    (user: IAgoraRTCRemoteUser) => {
      console.log("USER JOINED CHAT:", user);
      if (!remoteUsers.some((u) => u.uid === user.uid)) {
        const newJoining = {
          uid: user.uid,
          name: "test user",
          hasAudio: isAudioEnabled,
          hasVideo: isVideoEnabled,
          isLocal: false,
          videoTrack: user.videoTrack,
          audioTrack: user.audioTrack,
        };
        setRemoteUsers([...remoteUsers, newJoining]);
        // setParticipantCount((prev) => prev + 1);
      }
      showNotification("User Joined", `User ${user.uid} joined the class`, "success");
    },
    [remoteUsers, setRemoteUsers],
  );
  // Add local user to usersInRoom when tracks are initialized
  useEffect(() => {
    if (localTracks.audioTrack && localTracks.videoTrack) {
      setLocalUser({
        uid: uid,
        name: user?.firstName || "You",
        hasAudio: isAudioEnabled,
        hasVideo: isVideoEnabled,
        isLocal: true,
      });
    }
  }, [localTracks, uid, user, isAudioEnabled, isVideoEnabled]);

  // Update local user status when audio/video is toggled
  useEffect(() => {
    setLocalUser({ ...localUser, hasAudio: isAudioEnabled, hasVideo: isVideoEnabled });
    // setRemoteUsers(remoteUsers.map((u) => (u.isLocal ? { ...u, hasAudio: isAudioEnabled, hasVideo: isVideoEnabled } : u)));
  }, [isAudioEnabled, isVideoEnabled]);

  // join messaging channel
  async function joinChannel() {
    try {
      // TODO: Replace with your token server implementation

      await RTMClient.login({ token });
      await RTMClient.subscribe(msChannelName);
      // setMessagingChannelName(msChannelName);
    } catch (error: any) {
      console.error("Error joining RTM:", error);
      showNotification("Chat Error", error?.message || "Failed to join RTM", "error");
    }
  }

  // Join the class
  // const joinClass = async () => {
  //   try {
  //     setIsJoining(true);

  //     if (!localTracks.audioTrack || !localTracks.videoTrack) {
  //       throw new Error("Local tracks not initialized");
  //     }

  //     // Publish tracks based on current settings
  //     const tracksToPublish = [];

  //     if (isAudioEnabled && localTracks.audioTrack) {
  //       tracksToPublish.push(localTracks.audioTrack);
  //     }

  //     if (isVideoEnabled && localTracks.videoTrack) {
  //       tracksToPublish.push(localTracks.videoTrack);
  //     }

  //     if (tracksToPublish.length > 0) {
  //       await client.publish(tracksToPublish);
  //     }

  //     // Notify that student has joined
  //     if (RTMClient) {
  //       await RTMClient.publish(
  //         msChannelName,
  //         JSON.stringify({
  //           text: JSON.stringify({
  //             type: "studentJoined",
  //             studentName: user?.firstName || "Student",
  //             studentId: uid,
  //           }),
  //           messageType: "ACTION",
  //         }),
  //       );
  //     }

  //     setIsVirtualClass(true);
  //     showNotification("Joined Class", "You have successfully joined the class", "success");
  //   } catch (error: any) {
  //     console.error("Error joining class:", error);
  //     showNotification("Join Error", error?.message || "Failed to join class", "error");
  //   } finally {
  //     setIsJoining(false);
  //   }
  // };

  // Initialize Agora clients on component mount
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        if (!appId || !client) {
          showNotification("Configuration Error", "Agora App ID is not provided", "error");
          return;
        }

        setIsJoiningMeeting(true);
        // Set up event listeners
        client.on("user-published", handleUserPublished);
        client.on("user-unpublished", handleUserUnpublished);
        client.on("user-joined", handleUserJoined);

        // Initialize Video/Audio and RTM clients
        initAudioVideo();
        initializeRTM();
      } catch (error: any) {
        console.error("Error initializing:", error);
        if (mounted) {
          showNotification("Connection Error", error?.message || "Failed to initialize", "error");
          setIsJoiningMeeting(false);
        }
      }
    };

    init();

    // Clean up on unmount
    return () => {
      mounted = false;
      console.log("Cleaning up Agora resources...");

      // Remove event listeners
      client.off("user-published", handleUserPublished);
      client.off("user-unpublished", handleUserUnpublished);
      client.off("user-joined", handleUserJoined);

      // Leave channel and clean up tracks
      const cleanup = async () => {
        try {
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

          console.log("Left Agora channel and cleaned up resources");
        } catch (error) {
          console.error("Error during cleanup:", error);
        }
      };

      cleanup();
    };
  }, [appId]);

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

  async function joinVirtualClass() {
    try {
      setIsJoining(true);
      await initializeRTC();
      await joinChannel();

      if (RTMClient) {
        await RTMClient.publish(
          msChannelName,
          JSON.stringify({
            text: JSON.stringify({
              type: "studentJoined",
              studentName: user?.firstName || "Student",
              studentId: uid,
            }),
            messageType: "ACTION",
          }),
        );
      }

      setIsVirtualClass(true);
      showNotification("Joined Class", "You have successfully joined the class", "success");
    } catch (error: any) {
      console.error("Error joining virtual class:", error);
      showNotification("Join Error", error?.message || "Failed to join virtual class", "error");
      return;
    } finally {
      setIsJoining(false);
    }
  }
  if (isVirtualClass) {
    return <VirtualClass />;
  }
  return (
    <div>
      <div className="flex w-full gap-6">
        <div className="rounded-lg min-h-[65vh] bg-[#000]/40 relative w-full flex flex-col basis-9/12" ref={videoRef}>
          <div className="absolute flex flex-col z-40 inset-0 border border-green-500">
            {/* button controls */}
            <div className="bg-black mt-auto flex justify-center py-4 gap-12 rounded-b-lg">
              <Button disabled={isJoining} onClick={toggleAudio} className="p-3 size-12 rounded-full border-[0.5px] border-white">
                {isAudioEnabled ? <Microphone size={24} color="white" /> : <MicrophoneSlash size={24} color="white" />}
              </Button>
              <Button disabled={isJoining} onClick={toggleVideo} className="p-3 size-12 rounded-full border-[0.5px] border-white">
                {isVideoEnabled ? <Video size={24} color="white" /> : <VideoSlash size={24} color="white" />}
              </Button>
            </div>
            <Button disabled={isJoining} onClick={joinVirtualClass}>
              Join
            </Button>
          </div>
        </div>

        {/* Users in waiting room */}
        <div className="basis-3/12 bg-[#000]/40 rounded-lg p-4">
          <h3 className="text-white text-lg font-semibold mb-4">Users in Waiting Room</h3>
          <div className="space-y-4">
            {[localUser, ...remoteUsers].map((user) => (
              <div key={user?.uid} className="flex items-center gap-3 text-white">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                    <User size={20} color="white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1">
                    {user?.hasAudio ? (
                      <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                        <Microphone size={12} color="white" />
                      </div>
                    ) : (
                      <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                        <MicrophoneSlash size={12} color="white" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">{`user ${user?.uid}`}</span>
                  <span className="text-sm text-gray-400">{user?.hasVideo ? "Camera on" : "Camera off"}</span>
                </div>
              </div>
            ))}
            {remoteUsers.length === 0 && <p className="text-gray-400 text-sm">No users in the waiting room</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingRoom;
