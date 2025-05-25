import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import useUserInfo from "@/hooks/useUserInfo";
import { useLiveClassChatStore } from "@/store/live-class-chat-store";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import AgoraRTC, { IAgoraRTCRemoteUser } from "agora-rtc-sdk-ng";
import AgoraRTM from "agora-rtm-sdk";
import { Calendar2, Microphone, MicrophoneSlash, User, Video, VideoSlash } from "iconsax-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import RescheduleClass from "./RescheduleClass";
import VideoClass from "./VideoClass";

export const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

const { RTM } = AgoraRTM;
interface VideoRoomProps {
  channelName: string;
  uid: string;
  userName: string;
  onLeave: () => void;
}

const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID!;
const userId = "bf73c42f5afa4e9b97941ec9e5adafe0";

const rtcToken =
  "007eJxTYMhY9bIp98CFwE55pa1rBD9uXVc/RcTjHdO0P1lCR9dsuvJRgSHZ0MzC1MjSwtDA2NjEyNAgKS3JOCkx1djI2CzF2DzV/HSqYUZDICNDVVoBCyMDBIL4rAye2fkl+QwMAOOFIOY=";
const rtmToken =
  "007eJxSYFjYVbp2nc7d8iPlpatz1prt89nnVh18+mDtHI9tnMfEvnsoMCQbmlmYGllaGBoYG5sYGRokpSUZJyWmGhsZm6UYm6eav0k1zHCYwMRQ/m8VCxMDIwMIg/gsYJKTwTkjsSS+KD8/V4EhKc3cONnEKM00MS3RJNUyydLc0sQwNdky1TQxJTEt1QCkFaKZsFpAAAAA//+qMTfu";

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

const LiveClass = ({ channelName, userName, onLeave }: VideoRoomProps) => {
  const [isJoining, setIsJoining] = useState(false);
  const user = useUserInfo();
  const uid = user?.userId || "";
  const msChannelName = "Chat_room";

  const videoRef = useRef<HTMLDivElement>(null);
  const [rescheduleClass, setRescheduleClass] = React.useState(false);

  const {
    isVirtualClass,
    setIsVirtualClass,
    localTracks,
    setLocalTracks,
    localUser,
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
    setMessagingChannelName,
  } = useLiveClassStore();

  async function initializeAgoraRTC() {
    try {
      if (!appId) {
        throw new Error("Agora App ID is not defined");
      }
      const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
      const videoTrack = await AgoraRTC.createCameraVideoTrack();
      
    } catch (error) {}
  }
  if (isVirtualClass) {
    return <VideoClass />;
  }
  return (
    <div className="flex w-full gap-6">
      <div className="rounded-lg min-h-[65vh] bg-[#000]/40 relative  w-full flex flex-col basis-9/12" ref={videoRef}>
        <div className="absolute flex flex-col z-40 inset-0 border border-green-500">
          <div className="flex flex-col m-auto text-white space-y-6 max-w-[301px] w-full">
            <p className="font-bold text-center text-[32px]">Camera is {isVideoEnabled ? "on" : "off"}</p>
            <div className="flex gap-2.5">
              <Button
                className="border-white border h-auto bg-transparent"
                onClick={() => setRescheduleClass(true)}
                disabled={isJoining}
              >
                <Calendar2 size={16} color="white" /> Reschedule Class
              </Button>
              <Button
                className="border border-white h-auto bg-white text-primary-blue-300"
                disabled={isJoining}
                onClick={startClass}
              >
                <Video size={16} color="#094989" /> {isJoining ? "Starting" : "Start Class"}
              </Button>
            </div>
            {/* <Button onClick={sendTestMessage}>Test message</Button> */}
            <div className="flex px-4 py-2 items-center rounded-lg gap-2.5 bg-black">
              <div className="space-y-0.5 gap-3 items-center">
                <p className="font-medium text-sm">Mark Attendance</p>
                <p className="font-medium text-[10px] tracking-[0%] ">
                  Track and manage student participation seamlessly in your virtual classroom.
                </p>
              </div>
              <Switch className="data-[state=checked]:bg-success-green" />
            </div>
            <div className="flex gap-6">
              <div className="basis-1/2">
                <p className="font-medium text-[10px] text-white mb-2">Start Time</p>
                <Input type="time" className="bg-black text-white rounded-lg" />
              </div>
              <div className="basis-1/2">
                <p className="font-medium text-[10px] text-white mb-2">End Time</p>
                <Input type="time" className="bg-black text-white rounded-lg" />
              </div>
            </div>
          </div>

          {/* button controls */}
          <div className="bg-black mt-auto flex justify-center py-4 gap-12 rounded-b-lg">
            <Button onClick={toggleAudio} className="p-3 size-12 rounded-full border-[0.5px] border-white">
              {isAudioEnabled ? <MicrophoneSlash size={24} color="white" /> : <Microphone size={24} color="white" />}
            </Button>
            <Button onClick={toggleVideo} className="p-3 size-12 rounded-full border-[0.5px] border-white">
              {isVideoEnabled ? <VideoSlash size={24} color="white" /> : <Video size={24} color="white" />}
            </Button>
          </div>
        </div>
      </div>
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
      {rescheduleClass && (
        <div className="basis-3/12">
          <RescheduleClass />
        </div>
      )}
    </div>
  );
};

export default LiveClass;
