// "use client";

// import { client } from "@/components/teacher/portal/teachings/liveClass/LiveClass";
// import { Button } from "@/components/ui/button";
// import { STUDENT_GET_CLASS_TOKEN } from "@/hooks/graphql/mutations/students/auth/mutation";
// import useUserInfo from "@/hooks/useUserInfo";
// import { getLiveUserInfo } from "@/lib/utils";
// import { useVirtualClass } from "@/provider/VirtualClassProvider";
// import { useLiveClassStore } from "@/store/student-live-class-store";
// import { useMutation } from "@apollo/client";
// import { Microphone, MicrophoneSlash, Video, VideoSlash } from "iconsax-react";
// import { Loader } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { toast } from "sonner";
// import VirtualClass from "./VirtualClass";
// import { IAgoraRTCRemoteUser } from "agora-rtc-sdk-ng";

// // Dynamically import Agora SDK on client-side only
// let AgoraRTC: any;
// let AgoraRTM: any;
// let RTM: any;

// if (typeof window !== "undefined") {
//   AgoraRTC = require("agora-rtc-sdk-ng").default;
//   AgoraRTM = require("agora-rtm-sdk").default;
//   RTM = AgoraRTM.RTM;
// }

// // Display notification messages
// const showNotification = (title: string, message: string, type: "success" | "error" | "info" = "info") => {
//   if (type === "success") {
//     toast.success(title, { description: message });
//   } else if (type === "error") {
//     toast.error(title, { description: message });
//   } else {
//     toast(title, { description: message });
//   }
// };

// // Add interface for user status
// interface UserStatus {
//   uid: string | number;
//   name: string;
//   hasAudio: boolean;
//   hasVideo: boolean;
//   isLocal: boolean;
// }

// interface RemoteUser {
//   uid: string | number;
//   name: string;
//   hasAudio: boolean;
//   hasVideo: boolean;
//   isLocal: boolean;
// }

// const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;

// const WaitingRoom = () => {
//   const [isJoining, setIsJoining] = useState(false);
//   // const { chatClient, handleChatLogin, chatRoomId } = useVirtualClass();

//   const {
//     isVirtualClass,
//     setIsVirtualClass,
//     localTracks,
//     setLocalTracks,
//     localUser,
//     setLocalUser,
//     isJoiningMeeting,
//     setIsJoiningMeeting,
//     setRemoteUsers,
//     remoteUsers,
//     localUserControls: { isAudioEnabled, isScreenSharing, isVideoEnabled },
//     forceMuteAudio,
//     toggleAudio,
//     toggleVideo,
//     leave,
//     setRTMClient,
//     RTMClient,
//     setWhiteboard,
//     setScreenShareUser,
//     setVideoRoomInfo,
//     videoRoomInfo,
//     setMessagingChannelName,
//     roomInfo,
//   } = useLiveClassStore();

//   const user = useUserInfo();
//   const uid = user?.userId || "";
//   const videoRef = useRef<HTMLDivElement>(null);

//   const [getVirtualClassTokens, { loading: isGettingVirtualClassTokens }] = useMutation(STUDENT_GET_CLASS_TOKEN, {
//     onCompleted: (data) => {
//       toast.success(data.student_joinVirtualClassroom.message);
//       setVideoRoomInfo({
//         chatToken: data?.student_joinVirtualClassroom.data.chatToken,
//         chatroomUUID: data?.student_joinVirtualClassroom.data.virtualClassroom.chatroomUUID || "",
//         roomUUID: data?.student_joinVirtualClassroom.data.roomUUID,
//         signalToken: data?.student_joinVirtualClassroom.data.signalToken,
//         token: data?.student_joinVirtualClassroom.data.token,
//         whiteboardToken: data?.student_joinVirtualClassroom.data.whiteboardToken,
//         whiteboardRoomUUID: data?.student_joinVirtualClassroom.data.virtualClassroom.whiteboardRoomUUID,
//       });
//     },
//     onError: (error) => {
//       toast.error(error.message);
//     },
//   });

//   const router = useRouter();
//   const chatRoomUserToken = videoRoomInfo?.chatToken || "";
//   const msChannelName = videoRoomInfo?.roomUUID || "";

//   console.log({ chatRoomUserToken });
//   const hasInitialized = useRef(false);

//   useEffect(() => {
//     if (roomInfo?.classroomId && roomInfo.userUUID && !hasInitialized.current) {
//       hasInitialized.current = true;
//       getVirtualClassTokens({
//         variables: {
//           input: {
//             classroomId: roomInfo.classroomId,
//             userUUID: roomInfo.userUUID,
//           },
//         },
//       });
//     }
//   }, [roomInfo?.classroomId, roomInfo?.userUUID]);

//   // Update handleUserPublished to only update media status
//   const handleUserPublished = useCallback(
//     async (user: IAgoraRTCRemoteUser, mediaType: "audio" | "video") => {
//       console.log("THIS IS USER PUBLISHED,", user, mediaType, remoteUsers);
//       try {
//         const result = await client.subscribe(user, mediaType);
//         // Check if user is sharing screen based on mediaSourceType
//         const isScreenShare = user.videoTrack?.getMediaStreamTrack().getSettings().displaySurface === "monitor";

//         const updatedUsers = remoteUsers.map((u) =>
//           u.uid === user.uid ? { ...u, [mediaType === "audio" ? "hasAudio" : "hasVideo"]: true } : u,
//         );

//         // If user doesn't exist in the array, add them
//         if (!remoteUsers.some((u) => u.uid === user.uid)) {
//           updatedUsers.push({
//             uid: user.uid,
//             name: String(user.uid).includes("teacher") ? "Teacher" : `User ${user.uid}`,
//             hasAudio: mediaType === "audio",
//             hasVideo: mediaType === "video",
//             videoTrack: user.videoTrack,
//             audioTrack: user.audioTrack,
//             screenShare: false,
//           });
//         }

//         setRemoteUsers(updatedUsers);

//         if (String(user.uid).includes("teacher")) {
//           showNotification("Teacher Connected", "Teacher media is now available", "success");
//         }
//       } catch (error) {
//         console.error("Error subscribing to user:", error);
//       }
//     },
//     [client, remoteUsers, setRemoteUsers],
//   );

//   // Update handleUserUnpublished to only update media status
//   const handleUserUnpublished = useCallback(
//     async (user: IAgoraRTCRemoteUser, mediaType: "audio" | "video") => {
//       try {
//         const result = await client.subscribe(user, mediaType);
//         console.log({ result });

//         const updatedUsers = remoteUsers.map((u) =>
//           u.uid === user.uid ? { ...u, [mediaType === "audio" ? "hasAudio" : "hasVideo"]: true } : u,
//         );

//         // If user doesn't exist in the array, add them
//         if (!remoteUsers.some((u) => u.uid === user.uid)) {
//           updatedUsers.push({
//             uid: user.uid,
//             name: String(user.uid).includes("teacher") ? "Teacher" : `User ${user.uid}`,
//             hasAudio: mediaType === "audio",
//             hasVideo: mediaType === "video",
//             videoTrack: user.videoTrack,
//             audioTrack: user.audioTrack,
//             screenShare: false,
//           });
//         }

//         setRemoteUsers(updatedUsers);

//         if (String(user.uid).includes("teacher")) {
//           showNotification("Teacher Connected", "Teacher media is now available", "success");
//         }
//       } catch (error) {
//         console.error("Error subscribing to user:", error);
//       }
//     },
//     [remoteUsers, setRemoteUsers],
//   );

//   const handleUserJoined = useCallback(
//     (user: IAgoraRTCRemoteUser) => {
//       console.log("USER JOINED CHAT:", user);
//       if (!remoteUsers.some((u) => u.uid === user.uid)) {
//         const newJoining = {
//           uid: user.uid,
//           name: `${getLiveUserInfo(user.uid.toString())?.firstName || ""} ${getLiveUserInfo(user.uid.toString())?.lastName || ""}`,
//           hasAudio: isAudioEnabled,
//           hasVideo: isVideoEnabled,
//           isLocal: false,
//           videoTrack: user.videoTrack,
//           audioTrack: user.audioTrack,
//           screenShare: false,
//         };
//         setRemoteUsers([...remoteUsers, newJoining]);
//       }
//       showNotification(
//         "User Joined",
//         `${getLiveUserInfo(user.uid.toString())?.firstName || ""} ${getLiveUserInfo(user.uid.toString())?.lastName || ""} joined the class`,
//         "success",
//       );
//     },
//     [remoteUsers, setRemoteUsers],
//   );

//   const handleUserLeft = useCallback(
//     (user: IAgoraRTCRemoteUser) => {
//       console.log("USER LEFT CHAT:", user);
//       if (!remoteUsers.some((u) => u.uid === user.uid)) {
//         setRemoteUsers(remoteUsers.filter((u) => u.uid !== user.uid));
//       }
//       showNotification(
//         "User left",
//         `${getLiveUserInfo(user.uid.toString())?.firstName || ""} ${getLiveUserInfo(user.uid.toString())?.lastName || ""} left the class`,
//         "success",
//       );
//     },
//     [remoteUsers, setRemoteUsers],
//   );

//   // Add RTC Event Listeners
//   useEffect(() => {
//     if (!client || !appId || !videoRoomInfo.roomUUID) return;
//     console.log("LISTENERS");
//     client.on("user-published", handleUserPublished);
//     client.on("user-unpublished", handleUserUnpublished);
//     client.on("user-joined", handleUserJoined);
//     client.on("user-left", handleUserLeft);

//     initAudioVideo();
//     initializeRTM();

//     return () => {
//       client.off("user-published", handleUserPublished);
//       client.off("user-unpublished", handleUserUnpublished);
//       client.off("user-joined", handleUserJoined);
//       client.off("user-left", handleUserLeft);

//       const cleanup = async () => {
//         try {
//           if (localTracks.audioTrack) {
//             await client.unpublish(localTracks.audioTrack);
//             localTracks.audioTrack.close();
//           }

//           if (localTracks.videoTrack) {
//             await client.unpublish(localTracks.videoTrack);
//             localTracks.videoTrack.close();
//           }

//           await client.leave();

//           if (RTMClient) {
//             await RTMClient.unsubscribe(msChannelName);
//             await RTMClient.logout();
//           }
//           // disbandChat();
//           console.log("Left Agora channel and cleaned up resources");
//         } catch (error) {
//           console.error("Error during cleanup:", error);
//         }
//       };

//       cleanup();
//     };
//   }, [client, appId, videoRoomInfo]);

//   // Play local video track when available
//   useEffect(() => {
//     if (localTracks.videoTrack && videoRef.current) {
//       localTracks.videoTrack.play(videoRef.current);
//       return () => {
//         if (localTracks.videoTrack) {
//           localTracks.videoTrack.stop();
//         }
//       };
//     }
//   }, [localTracks.videoTrack]);

//   async function initAudioVideo() {
//     try {
//       if (!appId || typeof window === "undefined") {
//         throw new Error("Agora App ID is not defined or running on server");
//       }

//       if (!AgoraRTC) {
//         throw new Error("AgoraRTC is not initialized");
//       }

//       const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
//       const videoTrack = await AgoraRTC.createCameraVideoTrack();
//       setLocalTracks({
//         videoTrack,
//         audioTrack,
//         screenTrack: null,
//       });

//       setLocalUser({
//         uid: uid.toString(),
//         audioTrack,
//         videoTrack,
//         hasAudio: audioTrack.enabled,
//         hasVideo: videoTrack.enabled,
//         isLocal: true,
//       });
//     } catch (error) {
//       showNotification("Error", "Failed to initialize audio/video tracks", "error");
//     }
//   }

//   async function initAgoraRTC() {
//     try {
//       if (!appId) {
//         throw new Error("Agora App ID is not defined");
//       }

//       if (!videoRoomInfo?.roomUUID && !videoRoomInfo.token) {
//         toast.error("Video Id and token not found");
//         return;
//       }

//       const uid = `${user?.firstName?.toLowerCase() || ""}_${user?.lastName?.toLowerCase() || ""}`;
//       // TODO: uncomment
//       await client.join(appId, videoRoomInfo?.roomUUID || "", videoRoomInfo.token, uid);

//       if (!localTracks.audioTrack || !localTracks.videoTrack) {
//         throw new Error("Local tracks not initialized");
//       }

//       // Publish tracks based on current settings
//       const tracksToPublish = [];

//       if (isAudioEnabled && localTracks.audioTrack) {
//         tracksToPublish.push(localTracks.audioTrack);
//       }

//       if (isVideoEnabled && localTracks.videoTrack) {
//         tracksToPublish.push(localTracks.videoTrack);
//       }

//       if (tracksToPublish.length > 0) {
//         await client.publish(tracksToPublish);
//       }
//     } catch (error) {
//       console.error("Error initializing RTC:", error);
//     }
//   }

//   async function initializeRTM() {
//     try {
//       if (typeof window === "undefined" || !RTM) {
//         throw new Error("RTM not available or running on server");
//       }

//       const userId = `${user?.firstName?.toLowerCase()}_${user?.lastName?.toLowerCase()}`;
//       const rtmClient = new RTM(appId, userId);
//       setRTMClient(rtmClient);
//       // Set up RTM event listeners
//       rtmClient.addEventListener("message", (event:any) => {
//         console.log("Message received:", event);
//         try {
//           const messageStr = typeof event.message === "string" ? event.message : new TextDecoder().decode(event.message);
//           const parsedMessage = JSON.parse(messageStr);
//           console.log({ parsedMessage });
//           const messageData = JSON.parse(parsedMessage.text);

//           console.log("Parsed message data:", messageData);
//           // Handle control messages
//           if (parsedMessage.messageType === "ACTION") {
//             if (messageData.type === "control") {
//               if (messageData.action === "classStarted") {
//                 // setClassStarted(true);
//                 showNotification("Class Started", `${messageData.teacherName || "Teacher"} has started the class`, "success");
//                 return;
//               }

//               if (messageData.action === "handRaised") {
//                 showNotification("Hand raised", `${messageData.user} raised their hand`, "info");
//                 return;
//               }
//               if (messageData.action === "handLowered") {
//                 showNotification("Hand lowered", `${messageData.user} lowered their hand`, "info");
//                 return;
//               }
//               if (messageData.action === "classEnded") {
//                 showNotification("Class Ended", "The teacher has ended the class", "info");
//                 setTimeout(() => {
//                   leave();
//                   router.replace("/student/dashboard");
//                   router.refresh();
//                 }, 3000);
//               }

//               if (messageData.action === "shareScreen") {
//                 showNotification(messageData.userId + " Someone is sharing their screen", "user is now sharing their screen");
//                 console.log({ messageData });
//                 setScreenShareUser(messageData.userId);
//               }

//               if (messageData.action === "endShareScreen") {
//                 showNotification(
//                   messageData.userId + " Someone stopped sharing their screen",
//                   "user stopped sharing their screen",
//                 );
//                 setScreenShareUser(null);
//               }
//               return;
//             }

//             if (messageData.type === "MUTE_ALL") {
//               forceMuteAudio();
//             }
//             if (messageData.type === "whiteboardActive") {
//               setWhiteboard({ showWhiteboard: true });
//               return;
//             }

//             if (messageData.type === "whiteboardInactive") {
//               console.log("Whiteboard inactive message received");
//               setWhiteboard({ showWhiteboard: false });
//               return;
//             }
//           }
//         } catch (error) {
//           console.error("Error parsing message:", error);
//         }
//       });

//       rtmClient.addEventListener("presence", (event:any) => {
//         console.log("PRESENCE EVENT,", event);
//         if (event.eventType === "SNAPSHOT") {
//           // Initial snapshot of all users in the room
//           // const initialUsers = [
//           //   {
//           //     uid: uid,
//           //     name: user?.firstName || "You",
//           //     hasAudio: isAudioEnabled,
//           //     hasVideo: isVideoEnabled,
//           //     isLocal: true,
//           //   },
//           // ];
//           // setLocalUser(initialUsers[0]);
//           showNotification("Connected", "You have joined the waiting room", "success");
//         } else if (event.eventType === "REMOTE_JOIN") {
//           // Add new user to the room
//           console.log("REMOTE PRESENCE EVENT,", event);

//           // setRemoteUsers([
//           //   ...remoteUsers,
//           //   {
//           //     uid: event.publisher,
//           //     name: event.publisher.includes("teacher") ? "Teacher" : `User ${event.publisher}`,
//           //     hasAudio: false,
//           //     hasVideo: false,
//           //     // isLocal: false,
//           //   },
//           // ]);

//           if (event.publisher.includes("teacher")) {
//             showNotification("Teacher Joined", "The teacher has joined the class", "success");
//           } else {
//             showNotification("Student Joined", `${event.publisher} has joined the waiting room`, "info");
//           }
//         } else if (event.eventType === "REMOTE_LEAVE") {
//           // Remove user from the room
//           // setRemoteUsers(remoteUsers.filter((u) => u.uid !== event.publisher));

//           if (event.publisher.includes("teacher")) {
//             showNotification("Teacher Left", "The teacher has left the class", "info");
//           } else {
//             showNotification("Student Left", `${event.publisher} has left the waiting room`, "info");
//           }
//         }
//       });

//       rtmClient.addEventListener("status", (event:any) => {
//         console.log("RTM status changed:", event);
//       });
//     } catch (error: any) {
//       console.error("Error initializing RTM:", error);
//       showNotification("Chat Error", error?.message || "Failed to initialize RTM", error);
//     }
//   }

//   // join messaging channel
//   async function joinChannel() {
//     try {
//       const token = videoRoomInfo?.signalToken;
//       if (!token) throw Error("Invalid token, Failed to join channel");

//       await RTMClient.login({ token });
//       await RTMClient.subscribe(msChannelName);
//       setMessagingChannelName(msChannelName);
//     } catch (error: any) {
//       console.error("Error joining RTM:", error);
//       showNotification("Chat Error", error?.message || "Failed to join RTM", "error");
//     }
//   }

//   async function startClass() {
//     try {
//       setIsJoining(true);
//       await initAgoraRTC();
//       await joinChannel();
//       // handleChatLogin(chatRoomUserToken);
//       setIsVirtualClass(true);
//     } catch (error) {
//       console.error("Error starting class:", error);
//       showNotification("Class Error", "Failed to start the class", "error");
//     } finally {
//       setIsJoining(false);
//     }
//   }

//   if (isVirtualClass) {
//     return <VirtualClass />;
//   }

//   if (videoRoomInfo.roomUUID) {
//     return (
//       <div>
//         <div className="flex w-full gap-6">
//           <div className="rounded-lg min-h-[65vh] bg-[#000]/40 relative w-full flex flex-col basis-9/12" ref={videoRef}>
//             <div className="absolute flex flex-col z-40 inset-0 ">
//               {/* button controls */}
//               <div className="bg-black mt-auto flex justify-center py-1 gap-12 rounded-b-lg">
//                 <Button
//                   disabled={isJoining}
//                   onClick={toggleAudio}
//                   className="p-3 size-12 rounded-full border-[0.5px] border-white"
//                 >
//                   {isAudioEnabled ? <Microphone size={24} color="white" /> : <MicrophoneSlash size={24} color="white" />}
//                 </Button>
//                 <Button
//                   disabled={isJoining}
//                   onClick={toggleVideo}
//                   className="p-3 size-12 rounded-full border-[0.5px] border-white"
//                 >
//                   {isVideoEnabled ? <Video size={24} color="white" /> : <VideoSlash size={24} color="white" />}
//                 </Button>
//               </div>
//               <div className="bg-black">
//                 <Button
//                   disabled={isJoining || isGettingVirtualClassTokens}
//                   onClick={startClass}
//                   className="bg-transparent w-full"
//                 >
//                   {isJoining ? "Joining" : "Join"}
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="">
//       {isGettingVirtualClassTokens && (
//         <div className="flex justify-center items-center">
//           <Loader className="animate-spin" />
//         </div>
//       )}
//     </div>
//   );
// };

// export default WaitingRoom;
