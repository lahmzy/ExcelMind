"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import moment from "moment";
import React, { useState } from "react";

const Classes = () => {
  const [currentDate, setCurrentDate] = useState(moment());

  function handlePreviousDay() {
    setCurrentDate((prevDate) => moment(prevDate).subtract(1, "days"));
  }
  function handleNextDay() {
    setCurrentDate((prevDate) => moment(prevDate).add(1, "days"));
  }

  return (
    <div>
      <div className="flex justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-bold text-2xl text-black tracking-[0%]">Classes</h1>
          <p className="text-base text-grey-500 tracking-grey-500">
            Here are your classes in an array which serves as your timetables
          </p>
        </div>
        <div className="">
          <div className="flex items-center gap-5">
            <Button
              onClick={handlePreviousDay}
              className="size-9 flex justify-center items-center rounded-full bg-primary-teal-100 shadow-none hover:bg-white"
            >
              <ArrowLeft2 size={24} color="#302F37" />
            </Button>
            <p className="font-medium text-base text-[#888888] tracking-[1.5%]">{`${currentDate.isSame(moment(), "day") ? "Today" : currentDate.format("dddd")} • ${currentDate.format("D MMM YYYY")}`}</p>
            <Button
              onClick={handleNextDay}
              className="size-9 flex justify-center items-center rounded-full bg-primary-teal-100 shadow-none hover:bg-white "
            >
              <ArrowRight2 size={24} color="#302F37" />
            </Button>
          </div>
        </div>
          </div>
          <section>
              
          </section>
    </div>
  );
};

export default Classes;
