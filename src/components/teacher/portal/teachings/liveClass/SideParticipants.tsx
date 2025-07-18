import { Input } from "@/components/ui/input";
import useUserInfo from "@/hooks/useUserInfo";
import { getLiveUserInfo } from "@/lib/utils";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { Microphone, MicrophoneSlash1, More, SearchNormal, Video, VideoSlash } from "iconsax-react";
import Image from "next/image";
import React, { useState } from "react";

const SideParticipants = () => {
  const [search, setSearch] = useState("");
  const { localUser, remoteUsers } = useLiveClassStore();

  const user = useUserInfo();

  const getAllParticipants = () => {
    const participants = [];

    // Add local user if available
    if (localUser) {
      participants.push({
        userName: `${user?.firstName || ""} ${user?.lastName || ""}`,
        userProfileImage: user?.avatarUrl,
        uid: localUser.uid,
        isLocal: true,
        hasAudio: localUser.hasAudio,
        hasVideo: localUser.hasVideo,
      });
    }

    // // Add remote users
    remoteUsers.forEach((user) => {
      participants.push({
        // userName: `${getLiveUserInfo(user.uid.toString())?.firstName || ""} ${getLiveUserInfo(user.uid.toString())?.lastName || ""}`,
        userName: user.name || user.uid,
        userProfileImage: "",
        uid: user.uid,
        isLocal: false,
        hasAudio: !!user.audioTrack,
        hasVideo: !!user.videoTrack,
      });
    });

    return participants;
  };

  return (
    <div className="py-4 space-y-4">
      <div className="border border-grey-200 px-4 py-[9px] rounded-lg flex gap-3 items-center">
        <SearchNormal size={16} color="#8999A9" />
        <Input
          className="p-0 md:p-0 h-auto border-none outline-none bg-transparent focus:ring-transparent focus:border-none placeholder:font-medium placeholder:text-grey-400 placeholder:text-base focus:outline-none"
          type="search"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="space-y-4">
        {getAllParticipants()
          ?.filter((item) => item.userName.includes(search))
          .map((participant) => <Participant key={participant.uid} {...participant} />)}
      </div>
    </div>
  );
};

function Participant({
  uid,
  hasAudio,
  hasVideo,
  userName,
  userProfileImage,
}: {
  uid: string | number;
  isLocal: boolean;
  hasAudio: boolean;
  hasVideo: boolean;
  userName: string;
  userProfileImage?: string | null;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2 bg-grey-100 rounded">
      <div className="flex gap-2 items-center">
        <div className="size-[30px] rounded-full">
          <Image
            src={userProfileImage || "/images/annetBlack.png"}
            alt="user profile"
            width={30}
            height={30}
            className="size-[30px]"
          />
        </div>
        <p className="font-medium text-xs ">{userName}</p>
      </div>
      <div className="flex items-center gap-[9.32px]">
        {hasAudio ? <Microphone size={16} color="#8999A9" /> : <MicrophoneSlash1 size={16} color="#8999A9" />}
        {hasVideo ? <Video size={16} color="#8999A9" /> : <VideoSlash size={16} color="#8999A9" />}
        <More size={16} color="#8999A9" className="rotate-90" />
      </div>
    </div>
  );
}
export default SideParticipants;
