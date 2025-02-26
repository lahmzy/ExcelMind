import EventsTabs from "@/components/teacher/portal/calendar/events/EventsTabs";
import Header from "@/components/teacher/portal/calendar/events/Header";
const page = () => {
  return (
    <div className="space-y-[38px]">
      <Header />
      <EventsTabs />
    </div>
  );
};

export default page;
