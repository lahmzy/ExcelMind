import WaitingRoom from "@/components/student/portal/classes/WaitingRoom";
import { VirtualClassProvider } from "@/provider/VirtualClassProvider";
import React from "react";

const Live = () => {
  const isWaiting = true;

  return (
    <div>
      <VirtualClassProvider>
        <WaitingRoom />
      </VirtualClassProvider>
    </div>
  );
};

export default Live;
