import EmptyList from "./EmptyList";
import EventCard from "./EventCard";

const AllEvents = () => {
  const isEmpty = false;
  return (
    <div className="pt-4">
      {isEmpty ? (
        <EmptyList text="No Event Created Yet" />
      ) : (
        <div className="space-y-[18px]">
          <EventCard isOngoing />
          <EventCard />
        </div>
      )}
    </div>
  );
};

export default AllEvents;
