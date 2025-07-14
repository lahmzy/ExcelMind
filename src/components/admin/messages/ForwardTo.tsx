'use client'
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@radix-ui/react-checkbox";
import { Search } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import React, { useState } from "react";
import ForwardToCard from "./ForwardToCard";
import { studentsList } from "./messagesData";
import ParentList from "../../shared/ParentList";
import StudentList from "../../shared/StudentList";
import TeachersList from "../../shared/TeachersList";

interface ForwardToProps {
  selectedUser: { id: string; label: string; avatar?: string | StaticImageData }[];
  setSelectedUser: React.Dispatch<React.SetStateAction<{ id: string; label: string; avatar?: string | StaticImageData }[]>>;
}

const ForwardTo: React.FC<ForwardToProps> = ({ selectedUser, setSelectedUser, ...props }) => {
  const tabs = [
    { id: "frequently-contacted", label: "Frequently Contacted", component: "" },
    { id: "teachers", label: "Teachers", component: <TeachersList selected={selectedUser} setSelected={setSelectedUser} {...props} /> },
    // { id: "parents", label: "Parents", component: <ParentList selected={selectedUser} setSelected={setSelectedUser} /> },
    { id: "students", label: "Students", component: <StudentList selected={selectedUser} setSelected={setSelectedUser} /> },
  ];

  const toggleSelection = (id: string, label: string, avatar: string | StaticImageData) => {
    setSelectedUser((prev) => {
      const exists = prev.some((item) => item.id === id);
      return exists ? prev.filter((item) => item.id !== id) : [...prev, { id, label, avatar }];
    });
  };

  const handleRemove = (id: string) => {
    const editedStudents = selectedUser.filter((item) => item.id !== id);
    setSelectedUser(editedStudents);
  };

  return (
    <div className="bg-background px-8 py-12 flex flex-col gap-4 max-h-[80vh] overflow-y-scroll default-scroll">
      <header className="border-b border-b-grey-200 pb-4">
        <h2 className=" font-bold text-lg ">Add New Message</h2>
        <p className="">Select recipients to send a message to:</p>
      </header>
      <div className="flex items-center w-full  border border-gray-200 rounded-[3.79px] px-3 py-2">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search for name or email"
          className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-foreground font-bold text-sm">{selectedUser.length} selected</p>
        <div className="flex flex-wrap gap-2">
          {selectedUser.map((user) => (
            <ForwardToCard handleRemove={handleRemove} key={user.id} id={user.id} label={user.label} />
          ))}
        </div>
      </div>
      <main className="flex flex-col gap-3">
        <Tabs className="w-full" defaultValue="teachers">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                             rounded-none px-4 data-[state=active]:text-em-black
                             data-[state=active]:bg-transparent hover:text-blue-600 font-semibold text-grey-400 text-sm transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className=" p-6">
              <div className="">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
};

export default ForwardTo;
