"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogOverlay, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import useUserInfo from "@/hooks/useUserInfo";
import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { useLiveClassStore } from "@/store/student-live-class-store";
import { Clock } from "iconsax-react";
import { X } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const JoinClass = ({
  subject,
  endTime,
  startTime,
  isFreePeriod,
  id,
  virtualClassroom,
  subjectId,
}: ITimetableDay["periods"][0]) => {
  const router = useRouter();
  const { setRoomInfo } = useLiveClassStore();
  const user = useUserInfo();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Signal that this code is now running on the client
    setIsMounted(true);
  }, []);

  // const now = moment();
  // const start = moment(startTime, "HH:mm").subtract(15, "minutes");
  // const end = moment(endTime, "HH:mm");
  // const isWithinClassTime = now.isBetween(start, end);

  // Prevent SSR rendering this part until it's mounted
  if (!isMounted || !user) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-[80%] bg-success-green text-white mx-auto mt-[7.7px] rounded-[26px] py-[5.2px] px-[10.4px] font-bold">
          Join Class
        </Button>
      </DialogTrigger>
      <DialogOverlay className="bg-[#000]/90">
        <DialogContent
          showCloseButton={false}
          className="bg-transparent flex gap-4 p-0 border-none shadow-none min-w-[700px] flex-row-reverse"
        >
          <div className="flex justify-end ">
            <DialogClose className="bg-white rounded-full size-10 flex justify-center items-center">
              <X size={20} color="#506375" />
            </DialogClose>
          </div>
          <div className="bg-white rounded-[20px] px-8 py-12 max-h-[90vh] overflow-y-auto flex-1 space-y-6">
            <DialogTitle className="text-center font-medium text-xl text-black tracking-[1.5%]">Start Class</DialogTitle>
            <div className="rounded-[16px]">
              <Image
                src="/images/classPlaceholder.png"
                width={585}
                height={154}
                alt="placeholder classroom"
                className="w-[585px] h-[154px] rounded-[16px] max-w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-center justify-center ">
              <p className="mb-1 text-xs font-light text-black">{subject?.subjectName || ""}</p>
              <h2 className="mb-6 font-bold text-2xl text-black">{virtualClassroom?.name || ""}</h2>
              <div className="mb-6 flex items-center gap-2.5">
                <span className="font-medium text-black">Grade 3D</span>{" "}
                <Badge className="font-normal bg-[#4BB54326] space-x-[6.5px] rounded-[5.2px] py-[2.6px] px-[5.2px] hover:bg-[#4BB54326]">
                  <Clock size={20} color="#4BB543" />
                  <span className="text-xs text-[#4BB543]">{`${moment(startTime, "HH:mm").format("hh:mmA")}- ${moment(endTime, "HH:mm").format("hh:mmA")}`}</span>
                </Badge>
              </div>
              {/* <p className="mb-6">Others are currently in the class</p> */}
              <Button
                onClick={() => {
                  setRoomInfo({
                    periodId: id,
                    userUUID: user?.userId,
                  });
                  router.push("classes/live");
                }}
                className="sm:w-[254px] bg-success-green text-white mx-auto mt-[7.7px] rounded-[26px] py-4 px-[10.4px] font-bold"
              >
                Join Class
              </Button>
            </div>
          </div>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  );
};

export default JoinClass;
