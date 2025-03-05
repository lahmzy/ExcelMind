import Banner from "@/components/admin/dashboard/Banner";
import Dashboard from "@/components/admin/dashboard/Dashboard";

const page = () => {
  return (
    <section className="admin_container space-y-6 lg:space-y-8">
      <Banner />

      <div className="space-y-5">
        <Dashboard />
      </div>
    </section>
  );
};

export default page;
