import Events from "@/components/admin/communications/events/Events";
import EventsHeader from "@/components/admin/communications/events/EventsHeader";
import EventsTabs from "@/components/teacher/portal/calendar/events/EventsTabs";
import Header from "@/components/teacher/portal/calendar/events/Header";
const page = () => {
  return (
    <div className="space-y-[38px]">
      <Header />
      <Events />
    </div>
  );
};

export default page;
