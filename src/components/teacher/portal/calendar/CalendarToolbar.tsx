import { Button } from "@/components/ui/button";
import { Add, ArrowLeft3, ArrowRight3 } from "iconsax-react";
import { Navigate, ToolbarProps } from "react-big-calendar";
import AddEvents from "./AddEvents";
import { EventType } from "./BigEventCalendar";

interface Props {
  toolbar: ToolbarProps<EventType, object>;
  setView: React.Dispatch<React.SetStateAction<"month" | "week" | "work_week" | "day" | "agenda">>;
}
function CalendarToolbar({ toolbar, setView }: Props) {
  const goToBack = () => {
    toolbar.onNavigate(Navigate.PREVIOUS);
  };
  const goToNext = () => {
    toolbar.onNavigate(Navigate.NEXT);
  };
  const goToToday = () => {
    toolbar.onNavigate(Navigate.TODAY);
  };

  return (
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-[19px]">
        <button
          onClick={goToToday}
          className="text-sm py-[10px] rounded-[5px] px-4 font-medium text-custom-blue tracking-[0%] border-[0.5px] border-primary-blue-300"
        >
          Today
        </button>
        <div className="flex">
          <button onClick={goToBack}>
            <ArrowLeft3 size={24} color="#566676" />
          </button>
          <button onClick={goToNext}>
            <ArrowRight3 size={24} color="#566676" />
          </button>
        </div>
        <span className="font-medium text-base tracking-[0%] text-[#030229]">{toolbar.label}</span>
      </div>
      <div className="flex gap-6 items-center ">
        <div className="flex">
          <Button
            onClick={() => setView("day")}
            className="bg-custom-blue border border-custom-blue h-auto py-[10px] px-6 rounded-[5px] shadow-none hover:bg-custom-blue text-sm rounded-r-none border-r-0"
          >
            Day
          </Button>
          <Button
            onClick={() => setView("month")}
            className="border border-custom-blue text-custom-blue bg-white h-auto py-[10px] px-6 rounded-[5px] shadow-none hover:bg-white text-sm rounded-l-none"
          >
            Month
          </Button>
        </div>
        <AddEvents />
      </div>
    </div>
  );
}
export default CalendarToolbar;
