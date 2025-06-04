// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Switch } from "@/components/ui/switch";

// import {
//   TEACHER_GET_VIRTUAL_CLASSROOM_TOKEN,
//   TEACHER_START_VIRTUAL_CLASSROOM,
// } from "@/hooks/graphql/mutations/teacher/virtualClass/mutations";
// import useUserInfo from "@/hooks/useUserInfo";
// import { getLiveUserInfo } from "@/lib/utils";
// import { useVirtualClass } from "@/provider/VirtualClassProvider";
// import { useLiveClassStore } from "@/store/teacher-live-class-store";
// import { useMutation } from "@apollo/client";
// import { IAgoraRTCRemoteUser } from "agora-rtc-sdk-ng";
// // import AgoraRTM from "agora-rtm-sdk";
// import { Calendar2, Microphone, MicrophoneSlash, Video, VideoSlash } from "iconsax-react";
// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { toast } from "sonner";
// import RescheduleClass from "./RescheduleClass";
// import VideoClass from "./VideoClass";

import AgoraRTC from "agora-rtc-sdk-ng";

// let AgoraRTC: any;
// let AgoraRTM: any;
// let RTM: any;

// if (typeof window !== "undefined") {
//   AgoraRTC = require("agora-rtc-sdk-ng").default;
//   AgoraRTM = require("agora-rtm-sdk").default;
//   RTM = AgoraRTM.RTM;
// }
export const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
// interface VideoRoomProps {
//   channelName: string;
//   uid: string;
//   userName: string;
//   onLeave: () => void;
// }

// const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;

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

// const LiveClass = ({ channelName, userName, onLeave }: VideoRoomProps) => {
//   const [isJoining, setIsJoining] = useState(false);
//   const { chatClient, handleChatLogin, chatRoomId } = useVirtualClass();

//   const {
//     roomInfo,
//     isVirtualClass,
//     setIsVirtualClass,
//     localTracks,
//     setLocalTracks,
//     localUser,
//     setLocalUser,
//     isJoiningMeeting,
//     setRemoteUsers,
//     remoteUsers,
//     localUserControls: { isAudioEnabled, isScreenSharing, isVideoEnabled },
//     toggleAudio,
//     toggleVideo,
//     leave,
//     setRTMClient,
//     RTMClient,
//     setMessagingChannelName,
//     videoRoomInfo,
//     setVideoRoomInfo,
//   } = useLiveClassStore();

//   const [getVirtualClassTokens, { loading: isGettingVirtualClassTokens }] = useMutation(TEACHER_GET_VIRTUAL_CLASSROOM_TOKEN, {
//     onCompleted: (data) => {
//       console.log({ data });
//       toast.success(data.teacher_getVirtualClassroomToken.message);
//       setVideoRoomInfo({
//         chatToken: data?.teacher_getVirtualClassroomToken.data.chatToken,
//         chatroomUUID: data?.teacher_getVirtualClassroomToken.data.virtualClassroom.chatroomUUID || "",
//         roomUUID: data?.teacher_getVirtualClassroomToken.data.roomUUID,
//         signalToken: data?.teacher_getVirtualClassroomToken.data.signalToken,
//         token: data?.teacher_getVirtualClassroomToken.data.token,
//         whiteboardToken: data?.teacher_getVirtualClassroomToken.data.whiteboardToken,
//         whiteboardRoomUUID: data?.teacher_getVirtualClassroomToken.data.virtualClassroom.whiteboardRoomUUID,
//       });
//     },
//     onError: (error) => {
//       toast.error(error.message);
//     },
//   });

//   // const [startVirtualClassTokens, { loading: isStartingClassRoom }] = useMutation(TEACHER_START_VIRTUAL_CLASSROOM, {
//   //   onCompleted: (data) => {
//   //     console.log({ data });
//   //     toast.success(data.teacher_startVirtualClassroom.message);
//   //     getVirtualClassTokens({
//   //       variables: {
//   //         input: {
//   //           classArmId: roomInfo.classArmId,
//   //           periodId: roomInfo.periodId,
//   //           roomUUID: roomInfo.roomToken,
//   //         },
//   //       },
//   //     });
//   //   },
//   //   onError: (error) => {
//   //     toast.error(error.message);
//   //   },
//   // });

//   const user = useUserInfo();

//   const uid = user?.userId || "";

//   // const msChannelName = "Chat_room";
//   // const chatRoomUserToken = videoRoomInfo?.chatToken || "";

//   // TODO: uncomment
//   const msChannelName = videoRoomInfo?.roomUUID || "";
//   const chatRoomUserToken = videoRoomInfo?.chatToken || "";

//   // const msChannelName = "Chat_room";

//   const videoRef = useRef<HTMLDivElement>(null);
//   const [rescheduleClass, setRescheduleClass] = React.useState(false);

//   const hasInitialized = useRef(false);
//   useEffect(() => {
//     if (roomInfo?.roomToken && roomInfo.periodId && !hasInitialized.current) {
//       hasInitialized.current = true;
//       getVirtualClassTokens({
//         variables: {
//           input: {
//             classArmId: roomInfo.classArmId,
//             periodId: roomInfo.periodId,
//             roomUUID: roomInfo.roomToken,
//           },
//         },
//       });
//     }
//   }, [roomInfo?.roomToken]);

//   // Update handleUserPublished to only update media status
//   const handleUserPublished = useCallback(
//     async (user: IAgoraRTCRemoteUser, mediaType: "audio" | "video") => {
//       console.log("THIS IS USER PUBLISHED,", user, remoteUsers);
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
//         };
//         setRemoteUsers([...remoteUsers, newJoining]);
//         // setParticipantCount((prev) => prev + 1);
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
//     if (!client || !appId || !user) return;
//     client.on("user-published", handleUserPublished);
//     client.on("user-unpublished", handleUserUnpublished);
//     client.on("user-joined", handleUserJoined);
//     client.on("user-left", handleUserLeft);

//     if (typeof window !== "undefined") {
//       initAudioVideo();
//       initializeRTM();
//     }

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
//           disbandChat();
//           console.log("Left Agora channel and cleaned up resources");
//         } catch (error) {
//           console.error("Error during cleanup:", error);
//         }
//       };

//       cleanup();
//     };
//   }, [client, appId, user]);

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

//   // Add local user to usersInRoom when tracks are initialized
//   // useEffect(() => {
//   //   if (localTracks.audioTrack && localTracks.videoTrack) {
//   //     setLocalUser({
//   //       uid: uid,
//   //       name: user?.firstName || "You",
//   //       hasAudio: isAudioEnabled,
//   //       hasVideo: isVideoEnabled,
//   //       isLocal: true,
//   //     });
//   //   }
//   // }, [localTracks, uid, user, isAudioEnabled, isVideoEnabled]);

//   async function initAudioVideo() {
//     try {
//       if (!appId) {
//         throw new Error("Agora App ID is not defined");
//       }
//       const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
//       const videoTrack = await AgoraRTC.createCameraVideoTrack();
//       setLocalTracks({
//         videoTrack,
//         audioTrack,
//         screenTrack: null,
//       });

//       setLocalUser({
//         uid: user?.userId || "anonymous",
//         audioTrack,
//         videoTrack,
//         hasAudio: audioTrack.enabled,
//         hasVideo: videoTrack.enabled,
//         isLocal: true,
//         name: `${user?.firstName || ""} ${user?.lastName || ""}`,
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

//       await client.join(appId, videoRoomInfo?.roomUUID || "", videoRoomInfo?.token || "", uid);

//       // await client.join(appId, "Ikoto", rtcToken, uid);
//       // Create data stream to send username

//       // Unique user ID for Agora that can be split using '_'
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
//       // const rtmClient = new RTM(appId, userId || "");

//       // TODO: uncomment
//       const userId = `${user?.firstName?.toLowerCase()}_${user?.lastName?.toLowerCase()}`;
//       const rtmClient = new RTM(appId, userId);
//       setRTMClient(rtmClient);
//       // Set up RTM event listeners
//       rtmClient.addEventListener("message", (event:any) => {
//         console.log("Message received:", event);
//         try {
//           const messageStr = typeof event.message === "string" ? event.message : new TextDecoder().decode(event.message);
//           const parsedMessage = JSON.parse(messageStr);
//           const messageData = JSON.parse(parsedMessage.text);

//           console.log({ messageData });

//           // Handle control messages
//           if (parsedMessage.messageType === "ACTION" && messageData.type === "control") {
//             if (messageData.action === "handRaised") {
//               showNotification("Hand raised", `${messageData.user} raised their hand`, "info");
//               return;
//             }

//             if (messageData.action === "handLowered") {
//               showNotification("Hand lowered", `${messageData.user} lowered their hand`, "info");
//               return;
//             }

//             if (messageData.action === "classStarted") {
//               // setClassStarted(true);
//               showNotification("Class Started", `${messageData.teacherName || "Teacher"} has started the class`, "success");
//             } else if (messageData.action === "classEnded") {
//               showNotification("Class Ended", "The teacher has ended the class", "info");
//               setTimeout(() => {
//                 leave();
//                 window.location.href = "/teacher/dashboard";
//               }, 3000);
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
//       const token = videoRoomInfo.signalToken;
//       if (!token) throw Error("Invalid token, Failed to join channel");

//       await RTMClient.login({ token });
//       await RTMClient.subscribe(msChannelName);

//       setMessagingChannelName(msChannelName);
//     } catch (error: any) {
//       console.error("Error joining RTM:", error);
//       showNotification("Chat Error", error?.message || "Failed to join RTM", "error");
//     }
//   }

//   function disbandChat() {
//     chatClient
//       ?.destroyChatRoom({
//         chatRoomId: chatRoomId,
//         token: chatRoomUserToken,
//       })
//       .then((res: any) => console.log(res));
//   }

//   async function startClass() {
//     try {
//       setIsJoining(true);
//       await initAgoraRTC();
//       await joinChannel();
//       handleChatLogin(chatRoomUserToken);
//       setIsVirtualClass(true);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setIsJoining(false);
//     }
//   }

//   if (isVirtualClass) {
//     return <VideoClass />;
//   }
//   return (
//     <div className="flex w-full gap-6">
//       <div className="rounded-lg min-h-[65vh] bg-[#000]/40 relative  w-full flex flex-col basis-9/12" ref={videoRef}>
//         <div className="absolute flex flex-col z-40 inset-0 ">
//           <div className="flex flex-col m-auto text-white space-y-6 max-w-[301px] w-full">
//             <p className="font-bold text-center text-[32px]">Camera is {isVideoEnabled ? "on" : "off"}</p>
//             <div className="flex gap-2.5">
//               <Button
//                 className="border-white border h-auto bg-transparent"
//                 onClick={() => setRescheduleClass(true)}
//                 disabled={isJoining}
//               >
//                 <Calendar2 size={16} color="white" /> Reschedule Class
//               </Button>
//               <Button
//                 className="border border-white h-auto bg-white text-primary-blue-300"
//                 disabled={isJoining || isGettingVirtualClassTokens || !videoRoomInfo.roomUUID}
//                 onClick={startClass}
//               >
//                 <Video size={16} color="#094989" /> {isJoining ? "Starting" : "Start Class"}
//               </Button>
//             </div>
//             {/* <Button onClick={sendTestMessage}>Test message</Button> */}
//             <div className="flex px-4 py-2 items-center rounded-lg gap-2.5 bg-black">
//               <div className="space-y-0.5 gap-3 items-center">
//                 <p className="font-medium text-sm">Mark Attendance</p>
//                 <p className="font-medium text-[10px] tracking-[0%] ">
//                   Track and manage student participation seamlessly in your virtual classroom.
//                 </p>
//               </div>
//               <Switch className="data-[state=checked]:bg-success-green" />
//             </div>
//             <div className="flex gap-6">
//               <div className="basis-1/2">
//                 <p className="font-medium text-[10px] text-white mb-2">Start Time</p>
//                 <Input type="time" className="bg-black text-white rounded-lg" />
//               </div>
//               <div className="basis-1/2">
//                 <p className="font-medium text-[10px] text-white mb-2">End Time</p>
//                 <Input type="time" className="bg-black text-white rounded-lg" />
//               </div>
//             </div>
//           </div>

//           {/* button controls */}
//           <div className="bg-black mt-auto flex justify-center py-4 gap-12 rounded-b-lg">
//             <Button onClick={toggleAudio} className="p-3 size-12 rounded-full border-[0.5px] border-white">
//               {isAudioEnabled ? <MicrophoneSlash size={24} color="white" /> : <Microphone size={24} color="white" />}
//             </Button>
//             <Button onClick={toggleVideo} className="p-3 size-12 rounded-full border-[0.5px] border-white">
//               {isVideoEnabled ? <VideoSlash size={24} color="white" /> : <Video size={24} color="white" />}
//             </Button>
//           </div>
//         </div>
//       </div>
//       {/* <div className="basis-3/12 bg-[#000]/40 rounded-lg p-4">
//         <h3 className="text-white text-lg font-semibold mb-4">Users in Waiting Room</h3>
//         <div className="space-y-4">
//           {[localUser, ...remoteUsers].map((user) => (
//             <div key={user?.uid} className="flex items-center gap-3 text-white">
//               <div className="relative">
//                 <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
//                   <User size={20} color="white" />
//                 </div>
//                 <div className="absolute -bottom-1 -right-1">
//                   {user?.hasAudio ? (
//                     <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
//                       <Microphone size={12} color="white" />
//                     </div>
//                   ) : (
//                     <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
//                       <MicrophoneSlash size={12} color="white" />
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="flex flex-col">
//                 <span className="font-medium">{`user ${user?.uid}`}</span>
//                 <span className="text-sm text-gray-400">{user?.hasVideo ? "Camera on" : "Camera off"}</span>
//               </div>
//             </div>
//           ))}

//           {remoteUsers.length === 0 && <p className="text-gray-400 text-sm">No users in the waiting room</p>}
//         </div>
//       </div> */}
//       {rescheduleClass && (
//         <div className="basis-3/12">
//           <RescheduleClass />
//         </div>
//       )}
//     </div>
//   );
// };

// export default LiveClass;
