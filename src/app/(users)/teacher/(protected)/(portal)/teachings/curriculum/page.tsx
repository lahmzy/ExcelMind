import CurriculumNotification from "@/components/teacher/portal/teachings/curriculum/CurriculumNotification";
import CurriculumTabs from "@/components/teacher/portal/teachings/curriculum/CurriculumTabs";

const Page = () => {
  return (
    <div>
      <header className="mb-6">
        <h1 className="font-bold text-2xl text-black tracking-[0%] mb-1">Curriculum Management</h1>
        <p className="font-normal text-base text-black">View, upload, and manage curriculum materials</p>
      </header>
      <main className="space-y-6">
        {/* TODO */}
        {/* <CurriculumNotification /> */}
        <CurriculumTabs />
      </main>
    </div>
  );
};
export default Page;
