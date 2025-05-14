import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Calendar2, MicrophoneSlash, Video, VideoSlash } from "iconsax-react";
import React from "react";
import RescheduleClass from "./RescheduleClass";
import VideoClass from "./VideoClass";

const LiveClass = () => {
  // preview
  const live = true;
  const [rescheduleClass, setRescheduleClass] = React.useState(false);
  if (live) {
    return <VideoClass />;
  }
  return (
    <div className="flex w-full gap-6">
      <div className="rounded-lg min-h-[75vh] bg-[#000] w-full flex flex-col basis-9/12">
        <div className="flex flex-col m-auto text-white space-y-6 max-w-[301px] w-full">
          <p className="font-bold text-center text-[32px]">Camera is off</p>
          <div className="flex gap-2.5">
            <Button className="border-white border h-auto bg-transparent" onClick={() => setRescheduleClass(true)}>
              <Calendar2 size={16} color="white" /> Reschedule Class
            </Button>
            <Button className="border border-white h-auto bg-white text-primary-blue-300">
              <Video size={16} color="#094989" /> Start Class
            </Button>
          </div>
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
          <Button className="p-3 size-12 rounded-full border-[0.5px] border-white">
            <MicrophoneSlash size={24} color="white" />
          </Button>
          <Button className="p-3 size-12 rounded-full border-[0.5px] border-white">
            <VideoSlash size={24} color="white" />
          </Button>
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
