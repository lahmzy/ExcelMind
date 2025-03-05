import CreateEvent from "@/components/admin/communications/events/CreateEvent";

const Header = () => {
  return (
    <div className="flex flex-wrap gap-6 justify-between items-center">
      <div className="">
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">School Events</h1>
      </div>
      <div className="flex gap-4">
        <CreateEvent />
      </div>
    </div>
  );
};

export default Header;
