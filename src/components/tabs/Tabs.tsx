import { cn } from "@/lib/utils";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface Tab {
  value: string;
  label: string;
}

//using children because some tabs have a select input positioned right next right next to them
interface Props {
  tabHeader: Tab[];
  children?: React.ReactNode;
  tabContent: { key: string; content: React.ReactNode }[];
  total?: string;
  setActiveKey?: (key: string) => void;
  buttonClassName?: string;
  activeKey?:string
  handleValueChange?: (value: string) => void;
}

const CustomTabs = ({ children, tabHeader, tabContent, total, setActiveKey, buttonClassName,activeKey,handleValueChange }: Props) => {
  return (
    <Tabs defaultValue={activeKey||tabHeader[0].value} onValueChange={handleValueChange} className="w-full">
      <div className="flex gap-3 flex-wrap justify-between items-center w-full">
        <div className="flex gap-4">
          <TabsList className="flex w-full rounded-[100px] p-[2px] border border-grey-200 bg-[#FBFDFE]">
            {tabHeader.map((tab) => (
              <TabsTrigger
                key={tab.value}
                className={cn(
                  "data-[state=active]:bg-primary-blue-300 data-[state=active]:text-white data-[state=active]:rounded-[100px] py-[6px] h-full px-3 text-xs font-medium",
                  buttonClassName,
                )}
                value={tab.value}
                onClick={() => {
                  if (setActiveKey) {
                    setActiveKey(tab.value);
                  }
                }}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {children}
        </div>
        <p className="font-medium text-base text-grey-500">{total}</p>
      </div>
      {tabContent.map((item) => (
        <TabsContent key={item.key} value={item.key} className="min-h-[600px]">
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default CustomTabs;
