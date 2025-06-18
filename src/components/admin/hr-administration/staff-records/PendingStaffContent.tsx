import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import PendingRecordsTable from "./PendingRecordsTable";

const PendingStaffContent = () => {
  const tabs = [
    { id: "teachers", label: "Teachers", component: <PendingRecordsTable /> },
    { id: "other-staff", label: "Other Staff", component: <PendingRecordsTable /> },
  ];

  return (
    <main className="pb-12">
      <div>
        <Tabs className="w-full" defaultValue="teachers">
          <div className="flex items-center justify-between w-full ">
            <TabsList className="w-full flex justify-start bg-tranparent border border-grey-200 px-0 max-w-[196px] ml-4 rounded-full">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className=" data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-2 my-0
              rounded-full px-4 data-[state=active]:text-background data-[state=active]:bg-primary-blue-300 hover:brightness-110 font-medium text-grey-400 text-sm transition-colors"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="relative">
              <input
                type="text"
                placeholder="Search employees"
                className="w-full px-4 py-2 pr-12 text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm  focus:border-transparent transition-all duration-200 placeholder-gray-400"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                <Search size={20} />
              </button>
            </div>
          </div>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="">
              <div className="mt-7">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
};

export default PendingStaffContent;
