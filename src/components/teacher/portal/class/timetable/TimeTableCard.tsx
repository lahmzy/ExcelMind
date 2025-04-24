"use client";

import FormButton from "@/components/form/FormButton";
import SelectField from "@/components/form/SelectField";
import ControlledModal from "@/components/modal/ControlledModal";
import Modal from "@/components/modal/Modal";
import SheetModal from "@/components/modal/SheetModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { REPORT_TIMETABLE_CONFLICT } from "@/hooks/graphql/mutations/teacher/timetable/mutations";
import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Information } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import React, { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import ConfimTimeTable from "./ConfimTimeTable";
import RejectTimeTable from "./RejectTimeTable";
import TimeTableDetail from "./TimeTableDetail";

// interface TimeTableProp {
//   subjectTitle: string;
//   startTime: string;
//   endTime: string;
//   teacher: string;
//   classType: string;
// }

type TimetableProps = ITimetableDay["periods"][0];
interface Props extends TimetableProps {
  timePeriods?: { title: string; value: string }[];
}
const TimeTableCard: FC<Props> = ({ timePeriods, ...Props }) => {
  return (
    <div className="px-2 pt-4 pb-2 bg-background rounded-[8px] w-[177.4px]">
      <main className="flex flex-col gap-3 border-b border-b-grey-300 pb-2">
        <div className="flex flex-col gap-1">
          <Badge
            className={` px-2 py-[1px] max-w-[70px] rounded-[4px] font-bold text-[10px]  text-primary-blue-300 bg-[#E7F2FD]"`}
          >
            Live Class
          </Badge>
          <h3 className="text-sm font-bold text-em-black">{Props?.subject?.subjectName || ""}</h3>
        </div>

        <span className="text-grey-500 text-sm font-normal inline-block">{Props.teacher?.fullName || ""}</span>
        <p className={`text-primary-blue-300 font-medium text-xs`}>
          {Props?.startTime} - {Props?.endTime}
        </p>
      </main>
      <footer className="flex justify-between items-center pt-1">
        <span className="inline-block text-[10px] text-em-black">Lesson note</span>
        <div>
          <SheetModal
            side="right"
            className="lg:min-w-[658px]"
            content={
              <TimeTableDetail
                endTime={Props.endTime}
                startTime={Props.startTime}
                classType={"Live Class"}
                id={Props.id}
                subjectName={Props.subject?.subjectName || ""}
                // handleOpenModal={handleOpenModal}
              />
            }
          >
            <span className="text-[10px] text-primary-blue-300 underline cursor-pointer">View</span>
          </SheetModal>
        </div>
      </footer>
    </div>
  );
};

export default TimeTableCard;
