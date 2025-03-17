"use client";

import CreateAnnouncement from "@/components/shared/CreateAnnouncement";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { VolumeHigh } from "iconsax-react";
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
  // const [] = useState()
  const { terms, isLoading } = useTerms();
  return (
    <section className="space-y-[38px]">
      <div className="flex justify-between gap-3 mb-6 ">
        <p className="text-2xl tracking-[0%] text-black py-[9.5px] pl-3 font-bold">Announcement</p>
        <div className="flex items-center gap-4">
          <Select>
            <SelectTrigger className="px-4 py-[10px] text-sm font-medium text-custom-blue border-[0.5px] border-custom-blue h-auto bg-transparent">
              <SelectValue placeholder="Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="2025/2026 Term 1">2025/2026 Term 1</SelectItem>
                <SelectItem value="2025/2026 Term 2">2025/2026 Term 2</SelectItem>
                <SelectItem value="2026/2027 Term 1">2026/2027 Term 1</SelectItem>
                <SelectItem value="2026/2027 Term 2">2026/2027 Term 2</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <CreateAnnouncement>
            <div className="flex items-center gap-2 bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
              <VolumeHigh color="#FFF" size={20} />
              Create New Announcement
            </div>
          </CreateAnnouncement>
        </div>
      </div>
      <main>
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
      </main>
    </section>
  );
};

export default AnnouncementTabs;
