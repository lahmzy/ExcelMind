import React from "react";
import AnnouncementItem from "./AnnouncementItem";

const All = () => {
  return (
    <div>
      {[...Array(6)].map((_, i) => (
        <AnnouncementItem key={i} />
      ))}
    </div>
  );
};

export default All;
