import History from "@/components/admin/academic/payments/history/History";
import Overview from "@/components/admin/academic/payments/overview/Overview";
import StudentsTable from "@/components/admin/academic/payments/students/StudentsTable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tabs = [
  { id: "overview", label: "Overview", component: <Overview /> },
  { id: "students-payment", label: "Students Payment", component: <StudentsTable /> },
  { id: "transaction-history", label: "Transaction History", component: <History /> },
];

const Payment = () => {
  return (
    <section className=" space-y-6">
      <div className="flex gap-4 flex-wrap items-center justify-between pl-12 pr-14">
        <div className="space-y-2 py-6">
          <h1 className="text-2xl font-semibold">Payments</h1>
          <p className="text-gray-600">Track transactions, monitor outstanding fees, and analyze payment trends with ease.</p>
        </div>
        <Button className="h-auto py-[14px] px-4 font-medium text-base text-primary-blue-300 bg-[#EDECFE] hover:bg-[#EDECFE] rounded-[5px] border-[0.5px] border-primary-blue-300">
          Manage Fees
        </Button>
      </div>
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-blue-600 rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-blue-600 transition-colors"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="">
            <div className="">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default Payment;
