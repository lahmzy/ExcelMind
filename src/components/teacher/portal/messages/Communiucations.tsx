"use client"

import MessageSearch from "@/components/admin/messages/MessageSearch";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Add } from "iconsax-react";
import React,{useState} from "react";
import AllMessages from "./AllMessages";
import ActionMenu from "./ActionMenu";
import { useMessageStore } from "@/store/message-store";
import ControlledModal from "@/components/modal/ControlledModal";
import Compose from "./Compose";

const Communiucations = () => {

  
  const tabs = [
    { id: "all-messages", label: "All Messages", component: <AllMessages /> },
    { id: "un-read", label: "Unread", component: <div>hey</div> },
    { id: "read", label: "Read", component: <div>hey</div> },
    { id: "archive", label: "Archive", component: <div>hey</div> },
  ];

  const {selectedIds} = useMessageStore()

  const [composeModal,setComposeModal] = useState<boolean>(false)

  const handleClose = (val:boolean) => {
    setComposeModal(val)
  }


  return (
    <div className="border-grey-200 p-6 w-[420px] rounded-[10px] border self-start bg-background">
      <header className="flex flex-col gap-4">
        {selectedIds.length ? (<ActionMenu selectedStudents={selectedIds.length} />)  : <div className="justify-between items-center flex">
          <Button onClick={() => setComposeModal(true)} className="h-[39px] bg-[#094989] justify-end px-4 text-background text-sm font-bold flex items-center gap-2">
            <Add className="h-9 w-9" size={16} color="#ffffff" />
            <span className="inline-block">Compose</span>
          </Button>
        </div>}
        <MessageSearch />
      </header>
      <section className="mt-4">
        <Tabs className="w-full" defaultValue="all-messages">
          <TabsList className="border-b w-full flex justify-start gap-2 bg-transparent rounded-none">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b data-[state=active]:border-em-black data-[state=active]:shadow-none pb-3 pt-2 my-0
                rounded-none px-4 data-[state=active]:text-em-black
                data-[state=active]:bg-transparent font-medium text-sm text-grey-400  transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className=" ">
              <div className="">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    
     <ControlledModal className="sm:max-w-[800px] max-h-[90vh] overflow-y-scroll default-scroll" open={composeModal}handleOpen={handleClose} content={<Compose handleClose={handleClose} />} />
    </div>
  );
};

export default Communiucations;
