"use client";
import React, { useState } from "react";
import VideoGrid from "./VideoGrid";

const VideoComp = () => {
  const mockParticipants = [
    { id: 1, name: "You", isScreenSharing: false, isSelf: true },
    { id: 2, name: "John Doe", isScreenSharing: false, isSelf: false },
    { id: 3, name: "Jane Smith", isScreenSharing: false, isSelf: false },
    { id: 4, name: "Alex Johnson", isScreenSharing: false, isSelf: false },
    { id: 5, name: "Alex Dukes", isScreenSharing: false, isSelf: false },
    { id: 6, name: "Alex Marslow", isScreenSharing: false, isSelf: false },
    { id: 7, name: "Emma Wilson", isScreenSharing: false, isSelf: false },
    { id: 8, name: "Michael Brown", isScreenSharing: false, isSelf: false },
    { id: 9, name: "Sarah Davis", isScreenSharing: false, isSelf: false },
    { id: 10, name: "James Miller", isScreenSharing: false, isSelf: false },
    { id: 11, name: "Lisa Anderson", isScreenSharing: false, isSelf: false },
    { id: 12, name: "Robert Taylor", isScreenSharing: false, isSelf: false },
  ];

  const [participants, setParticipants] = useState(mockParticipants);
  const [participantCount, setParticipantCount] = useState(4);

  const toggleScreenSharing = (id: number) => {
    setParticipants(
      participants.map((p) => ({
        ...p,
        isScreenSharing: p.id === id ? !p.isScreenSharing : false,
      })),
    );
  };

  const addParticipant = () => {
    const newId = participants.length + 1;
    setParticipants([
      ...participants,
      {
        id: newId,
        name: `Participant ${newId}`,
        isScreenSharing: false,
        isSelf: false,
      },
    ]);
    setParticipantCount(participantCount + 1);
  };

  const removeParticipant = () => {
    if (participants.length > 1) {
      const filtered = participants.filter((p) => !p.isSelf).slice(0, -1);
      const self = participants.find((p) => p.isSelf);
      setParticipants(self ? [self, ...filtered] : filtered);
      setParticipantCount(participantCount - 1);
    }
  };

  return (
    <div className=" h-full">
      <VideoGrid participants={participants} toggleScreenSharing={toggleScreenSharing} />
    </div>
  );
};

export default VideoComp;
