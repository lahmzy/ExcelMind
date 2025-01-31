import Announcements from "@/components/admin/commnunications/announcements/Announcements";
import Header from "@/components/admin/commnunications/announcements/Header";

const Announcement = () => {
  return (
    <div className="admin_container pt-[34px] space-y-6 lg:space-y-8">
      <div className="mb-[44px]">
        <Header />
      </div>
      <section>
        <Announcements />
      </section>
    </div>
  );
};

export default Announcement;
