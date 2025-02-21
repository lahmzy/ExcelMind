import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import All from "./All";

const tabs = [
  {
    id: "all",
    label: "All Announcements",
    component: <All />,
  },
  {
    id: "draft",
    label: "Draft",
    component: <p>Specific Announcement</p>,
  },
];

const AnnouncementTabs = () => {
  return (
    <Card className="shadow-none border-none">
      <CardContent className="py-3 px-0">
        <Tabs defaultValue={tabs[0].id} className="w-full">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-white rounded-none h-auto px-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 text-grey-400 font-bold data-[state=active]:border-black data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-black tracking-[0px] rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-black transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-6">
              <div className="">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AnnouncementTabs;
