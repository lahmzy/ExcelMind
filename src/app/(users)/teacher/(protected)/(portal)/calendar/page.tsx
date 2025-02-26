import BigEventsCalendar from "@/components/teacher/portal/calendar/BigEventCalendar";

const page = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="mb-[38px]">
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">Calendar</h1>
      </div>
      <div className="flex-1">
        <BigEventsCalendar />
      </div>
    </div>
  );
};

export default page;
