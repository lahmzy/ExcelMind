import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { RESOLVE_TIMETABLE_CONFLICT } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import {
  IConflictData,
  useAdminTimetableScheduleConflict,
} from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableScheduleConflict";
import { sortTableByDaysOfTheWeek } from "@/lib/utils";
import { IPeriod, ITimetableDay } from "@/store/admin-tempTimetable-store";
import { TimetableConflictMeta } from "@/types";
import { useMutation } from "@apollo/client";
import { Information } from "iconsax-react";
import { Loader2 } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import { toast } from "sonner";

interface Props {
  id: string;
  days: ITimetableDay[];
  refetchQuery: () => void;
}
const ActiveClassTimetable = ({ days, refetchQuery }: Props) => {
  const daysOnly = sortTableByDaysOfTheWeek(days || []).flatMap((item) => item.day);

  const timePeriods =
    days?.[0]?.periods.flatMap(
      (val) => `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
    ) || [];

  const { data } = useAdminTimetableScheduleConflict();

  return (
    <div>
      <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
        <div className="py-7 rounded-[20px]">
          <ScrollArea className=" whitespace-nowrap rounded-md">
            <div className="">
              <div
                className="grid bg-grey-100 rounded-[10px]"
                style={{
                  gridTemplateColumns: `repeat(${daysOnly.length + 1}, 1fr)`,
                }}
              >
                <div className="py-3 px-4">
                  <p className="text-center  w-[165px] font-bold tex  t-sm uppercase text-black"></p>
                </div>
                {daysOnly.map((day, i) => (
                  <div className="py-3  px-4 " key={i}>
                    <p className="text-center w-[165px]  font-bold text-sm uppercase text-black">{day}</p>
                  </div>
                ))}
              </div>

              <div
                className="bg-grey-100 grid"
                style={{
                  gridTemplateColumns: `repeat(${daysOnly.length + 1}, 1fr)`,
                }}
              >
                <div
                  className="grid"
                  style={{
                    gridTemplateRows: `repeat(${timePeriods?.length}, 1fr}`,
                  }}
                >
                  {timePeriods.map((item) => (
                    <div className="py-3 flex items-center justify-center min-h-[89px]" key={item}>
                      <p className="text-center font-bold text-sm text-black">{item}</p>
                    </div>
                  ))}
                </div>

                <div
                  className="grid items-start col-span-5 "
                  style={{
                    gridTemplateColumns: `repeat(${daysOnly.length}, 1fr)`,
                  }}
                >
                  {sortTableByDaysOfTheWeek(days).map((day) => (
                    <div className="" key={day.id}>
                      {day.periods?.map((period, index) => (
                        <div className="py-3 px-4 " key={index}>
                          <SubjectTeacherInfo refetchQuery={refetchQuery} {...period} conflicts={data || []} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </main>
    </div>
  );
};

interface ISubjectTeacherInfo extends Omit<IPeriod, "days"> {
  conflicts: IConflictData[];
  refetchQuery: VoidFunction;
}
function SubjectTeacherInfo({ subject, refetchQuery, teacher, isFreePeriod, id, conflictMeta }: ISubjectTeacherInfo) {
  return (
    <div className="border-[0.5px] w-[165px] border-grey-200 rounded-[8px] flex flex-col bg-white p-3 space-y-2 min-h-[69px]">
      {isFreePeriod ? (
        <p className="text-wrap">FREE PERIOD</p>
      ) : (
        <>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <p className="font-bold text-sm text-black border-none line-clamp-1">{subject?.subjectName || ""}</p>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-bold text-sm text-black border-none">{subject?.subjectName || ""}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          {teacher?.fullName && (
            <div className="flex gap-[14px]  justify-between">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <p className="text-xs text-grey-500 border-[#F2F5F899] line-clamp-1">{teacher?.fullName || ""}</p>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs text-grey-500 border-[#F2F5F899] text-wrap">{teacher?.fullName || ""}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              {conflictMeta ? <Conflict refetchQuery={refetchQuery} {...conflictMeta} periodId={id} /> : <Approved />}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Approved() {
  return (
    <Dialog>
      <DialogTrigger>
        <Image alt="checked" src="/icons/checkbox.svg" width={16} height={16} />
      </DialogTrigger>
      <DialogContent className="py-[42px] px-[62px]">
        <DialogTitle className="sr-only">Time slot Status</DialogTitle>
        <div className="p-4 bg-[#4BB54333] border border-success-green text-success-green flex gap-2">
          <Image alt="checked" src="/icons/checkbox.svg" width={16} height={16} />
          <p className="font-medium text-base">Time slot approved</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface ConflictProps extends TimetableConflictMeta {
  periodId: string;
  refetchQuery: VoidFunction;
}
function Conflict(props: ConflictProps) {
  return (
    <Dialog>
      <DialogTrigger>
        <Information size={16} color="#DB4A35" />
      </DialogTrigger>
      <DialogContent className="py-[42px] px-[62px]">
        <DialogTitle className="sr-only">Time slot Status</DialogTitle>
        <div className="p-4 bg-[#DB4A3533] justify-between items-center border border-error-red text-error-red flex gap-2">
          <div className="flex gap-2 items-center">
            <Information size={16} color="#DB4A35" />
            <p className="font-medium text-base">Conflict raised</p>
          </div>
          <ViewConflict {...props} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ViewConflict({
  alternativeDay,
  periodId,
  alternativePeriodId,
  alternativeTime,
  reasonForUnavailability,
  refetchQuery,
}: ConflictProps) {
  const [resolveConflict, { loading }] = useMutation(RESOLVE_TIMETABLE_CONFLICT, {
    onCompleted: (data) => {
      if (data?.admin_resolveTimetableConflict.status === "success") {
        toast.success(data?.admin_resolveTimetableConflict.message || "Resolved successfully");
      }
      refetchQuery();
    },
    onError: (error) => {
      toast.success(error.message || "An error occurred");
    },
  });

  function handleResolution(type: "accept" | "reject") {
    resolveConflict({
      variables: {
        input: { periodId, approved: type === "accept" ? true : false, rejectionReason: "" },
      },
    });
  }
  return (
    <Dialog>
      <DialogTrigger className="underline">View</DialogTrigger>
      <DialogContent className="p-12 max-w-[635px] lg:w-full">
        <div className=" space-y-8">
          <div className="p-4 bg-[#DB4A3533] border border-error-red text-error-red flex gap-2">
            <div className="flex gap-2 items-center">
              <Information size={16} color="#DB4A35" />
              <p className="font-medium text-base">Conflict Raised</p>
            </div>
          </div>
          <form className="space-y-8">
            <div className="space-y-2">
              <label htmlFor="reason" className="font-medium text-base text-grey-500">
                Reason for unavailability
              </label>
              <Input
                id="reason"
                className="p-3 lg:p-4 text-black font-medium h-auto"
                readOnly
                value={reasonForUnavailability || ""}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="reason" className="font-medium text-base text-grey-500">
                Available Period
              </label>
              <div className="grid grid-cols-2 gap-8">
                <Input
                  id="alternativeDay"
                  className="p-3 lg:p-4 text-black font-medium h-auto"
                  readOnly
                  value={alternativeDay || ""}
                />

                <Input
                  id="alternative period"
                  readOnly
                  className="p-3 lg:p-4 text-black font-medium h-auto"
                  value={alternativeTime}
                />
              </div>
            </div>
            {loading ? (
              <Loader2 />
            ) : (
              <div className="flex justify-end items-center gap-2.5">
                <Button
                  type="button"
                  onClick={() => handleResolution("reject")}
                  disabled={loading}
                  className="h-auto p-4 text-custom-blue text-sm font-medium bg-white border border-grey-200 rounded-[5px]"
                >
                  Reject conflict
                </Button>
                <Button
                  type="button"
                  onClick={() => handleResolution("accept")}
                  disabled={loading}
                  className="h-auto p-4 text-white border border-custom-blue text-sm font-medium bg-custom-blue rounded-[5px]"
                >
                  Change schedule
                </Button>
              </div>
            )}
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ActiveClassTimetable;
