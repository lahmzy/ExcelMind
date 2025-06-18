"use client";

import type {
  ICameraVideoTrack,
  ILocalVideoTrack,
  IMicrophoneAudioTrack,
  IRemoteAudioTrack,
  IRemoteVideoTrack,
} from "agora-rtc-sdk-ng";
import { Mic, MicOff, Monitor, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Participant {
  id: number;
  name: string;
  isScreenSharing: boolean;
  isSelf: boolean;
}

interface VideoTileProps {
  // participant: Participant;
  // isSmall?: boolean;
  // isScreenSharing?: boolean;
  // toggleScreenSharing: (id: number) => void;
  videoTrack: ICameraVideoTrack | IRemoteVideoTrack | ILocalVideoTrack | null;
  audioTrack: IMicrophoneAudioTrack | IRemoteAudioTrack | null;
  userName: string;
  isLocal: boolean;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isScreenShare: boolean;
}

export default function VideoTile({
  // participant,
  // isSmall = false,
  // isScreenSharing = false,
  // toggleScreenSharing,
  videoTrack,
  audioTrack,
  userName,
  isLocal,
  isVideoEnabled,
  isAudioEnabled,
  isScreenShare,
}: VideoTileProps) {
  const [isMuted, setIsMuted] = useState(false);

  const videoRef = useRef<HTMLDivElement>(null);
  console.log({ videoTrack });

  useEffect(() => {
    try {
      if (videoTrack && videoRef.current) {
        videoTrack.play(videoRef.current);
        console.log("Playing video track", videoTrack);
        return () => {
          try {
            videoTrack.stop();
          } catch (error) {
            console.error("Error stopping video track:", error);
          }
        };
      }
    } catch (error) {
      console.error("Error playing video track:", error);
    }
  }, [videoTrack, isVideoEnabled]);

  // play only remote users audioTrack
  useEffect(() => {
    if (audioTrack && !isLocal) {
      audioTrack.play();

      return () => {
        audioTrack.stop();
      };
    }
  }, [audioTrack, isLocal]);

  console.log({ videoTrack, audioTrack, isVideoEnabled, isAudioEnabled });
  return (
    <div
      className={`relative rounded-[16px] overflow-hidden min-h-[176px] h-full w-full ${isScreenShare ? "bg-gray-800" : "bg-gray-700"}`}
    >
      {/* Video placeholder */}
      {isScreenShare ? (
        <div className="h-full w-full flex items-center justify-center bg-gray-800">
          <div className="text-center">
            <Monitor className="mx-auto mb-2 text-gray-400" size={48} />
            <p className="text-sm text-gray-300">{userName || ""} is sharing their screen</p>
          </div>
        </div>
      ) : isVideoEnabled && videoTrack ? (
        <div ref={videoRef} className="w-full h-full" />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-grey-700">
          <User className="h-12 w-12 text-white opacity-75" size={48} color="#FFF" />
        </div>
      )}

      {/* Participant info overlay */}
      <div
        // className={`absolute top-0  bottom-0 flex flex-col justify-between left-0 right-0 bg-black/50 p-2 ${isSmall ? "text-xs" : "text-sm"}`}
        className={`absolute top-0  bottom-0 flex flex-col justify-between left-0 right-0  p-2 ${"text-sm"}`}
      >
        <div className="flex ml-auto gap-1">
          <button
            // onClick={toggleMute}
            type="button"
            className="text-white bg-[#CFE5FCB2] rounded-full flex justify-center items-center size-6 hover:text-gray-300"
          >
            {/* {isMuted ? <MicOff size={isSmall ? 14 : 18} /> : <Mic size={isSmall ? 14 : 18} />} */}
            {isAudioEnabled ? <Mic size={18} /> : <MicOff size={18} />}
          </button>
          {/* {participant.isSelf && !isSmall && (
            <button onClick={() => toggleScreenSharing(participant.id)} className="text-white hover:text-gray-300 ml-1">
              <Monitor size={18} />
            </button>
          )} */}
        </div>
        <div className="flex justify-between items-center">
          <span className="truncate text-white font-bold text-sm">{userName}</span>
        </div>
      </div>
    </div>
  );
}
