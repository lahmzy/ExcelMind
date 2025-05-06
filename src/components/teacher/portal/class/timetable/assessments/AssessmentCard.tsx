import { Badge } from "@/components/ui/badge";
import { ResponseData } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import moment from "moment";
import React from "react";

const AssessmentCard = ({ subjectName, endTime, date, startTime }: ResponseData["timetable"]["subjects"][0]) => {
  return (
    <div className="bg-white rounded-lg py-2 px-4 w-[306.33px]">
      <Badge className="py-[1px] px-2 text-primary-blue-300 bg-[#CFE5FC80] mb-2">Virtual</Badge>
      <div className="space-y-[6px]">
        <h2 className="font-bold text-sm text-black">{subjectName || ""}</h2>
        <p className="text-xs font-bold text-primary-blue-300">{`${moment(date).format("Do MMM")} - ${moment(startTime, "HH:mm").format("hh:mmA")} - ${moment(endTime, "HH:mm").format("hh:mmA")}`}</p>
        <p className="font-medium text-xs text-primary-blue-400">
          <span className="mr-1">Venue:</span>
          <span>e-Exam Room</span>
        </p>
      </div>
    </div>
  );
};

export default AssessmentCard;
