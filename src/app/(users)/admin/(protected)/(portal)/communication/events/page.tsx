import Events from "@/components/admin/communications/events/Events";
import EventsHeader from "@/components/admin/communications/events/EventsHeader";

const page = () => {
  return (
    <div className="admin_container pt-[34px] space-y-6 lg:space-y-8">
      <div className="mb-[44px]">
        <EventsHeader />
      </div>
      <section>
        <Events />
      </section>
    </div>
  );
};

export default page;
