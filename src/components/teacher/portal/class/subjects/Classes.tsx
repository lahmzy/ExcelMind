import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PastClasses from './PastClasses';

const tabs = [
    { id: "upcoming-classes", label: "Upcoming Classes", component: <div>Up Comming Classes</div> },
    { id: "past-classes", label: "Past Classes", component: <PastClasses /> },
  ];

const Classes = () => {
  return (
    <div className='bg-[#F4FCFD] rounded-[8px] px-4 py-4 mt-4'>
      <h2 className='text-sm font-bold text-em-black'>Classes:</h2>
      <main className="pb-12 rounded-lg px-1 pt-4">
              <Tabs className="w-full" defaultValue='past-classes'>
                <TabsList className="border-b w-full flex justify-start gap-5 rounded-t-lg bg-[#F4FCFD] rounded-none h-auto">
                  {tabs.map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none py-3 my-0
                              rounded-none data-[state=active]:text-em-black
                              data-[state=active]:bg-transparent hover:text-blue-600 font-normal text-grey-500 text-xs rounded-t-lg  transition-colors"
                    >
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
      
                {tabs.map((tab) => (
                  <TabsContent key={tab.id} value={tab.id} className="px-4">
                    <div className="mt-4">{tab.component}</div>
                  </TabsContent>
                ))}
              </Tabs>
            </main>
    </div>
  )
}

export default Classes
