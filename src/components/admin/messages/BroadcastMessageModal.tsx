'use client'
import { Button } from "@/components/ui/button";
import { Paperclip, X } from "lucide-react";
import { StaticImageData } from "next/image";
import React, { useState } from "react";
import ForwardTo from "./ForwardTo";
import ForwardToCard from "./ForwardToCard";

const BroadcastMessageModal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{ id: string; label: string; avatar?: string | StaticImageData }[]>([]);
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);

  const handleAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSend = () => {
    // send logic here
    setOpen(false);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)} className="bg-primary-blue-300 text-white font-bold">
        Broadcast Message
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden border border-gray-100 relative flex flex-col p-0">
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-white">
              <h2 className="font-bold text-xl text-em-black">Broadcast Message</h2>
              <button className="text-gray-400 hover:text-gray-600" aria-label="Close" onClick={() => setOpen(false)}>
                <X size={28} />
              </button>
            </div>
            {/* Recipients */}
            <div className="px-8 pt-6">
              <ForwardTo selectedUser={selectedUser} setSelectedUser={setSelectedUser} />
              {selectedUser.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedUser.map((user) => (
                    <ForwardToCard
                      key={user.id}
                      id={user.id}
                      label={user.label}
                      handleRemove={() => setSelectedUser(selectedUser.filter((u) => u.id !== user.id))}
                    />
                  ))}
                </div>
              )}
            </div>
            {/* Message and Attachment */}
            <form
              className="flex flex-col gap-6 px-8 py-8"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Message</label>
                <textarea
                  className="w-full h-32 border border-gray-200 rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-accent-orange-200 text-gray-700 text-sm"
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3">
                <label htmlFor="attachment" className="flex items-center gap-2 cursor-pointer text-primary-blue-300 font-medium">
                  <Paperclip size={20} />
                  {attachment ? attachment.name : "Attach file"}
                </label>
                <input id="attachment" type="file" className="hidden" onChange={handleAttachment} />
              </div>
              <Button
                type="submit"
                className="w-full mt-4 bg-primary-blue-300 hover:bg-primary-blue-400 text-white font-bold py-3 rounded-md text-lg transition-colors disabled:opacity-60"
                disabled={!message.trim() || selectedUser.length === 0}
              >
                Send Broadcast
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default BroadcastMessageModal;
