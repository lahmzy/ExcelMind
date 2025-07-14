'use client'
import { Button } from "@/components/ui/button";
import { Paperclip, Smile, X } from "lucide-react";
import { StaticImageData } from "next/image";
import React, { useEffect, useState } from "react";
import ForwardToCard from "./ForwardToCard";

interface ForwardToProps {
  selectedUsers: { id: string; label: string; avatar?: string | StaticImageData }[];
  onSend: (payload: { message: string; attachment: File | null }) => void;
  // setSelectedUser: React.Dispatch<React.SetStateAction<{ id: string; label: string; avatar?: string | StaticImageData }[]>>;
}

const BroadcastMessage: React.FC<ForwardToProps> = ({ selectedUsers, onSend }) => {
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);

  const handleAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    onSend({ message, attachment });
    setMessage("");
    setAttachment(null);
  };

useEffect(() => {
  onSend({ message, attachment });
}, [message, attachment]);

  return (
    <div className="bg-background px-8 py-12 flex flex-col gap-4 max-h-[80vh] overflow-y-scroll default-scroll">
      <header className="border-b border-b-grey-200 pb-4">
        <h2 className=" font-bold text-lg ">Create a Broadcast Messaage</h2>
      </header>
      <div className="flex flex-col gap-2">
        <p className="text-foreground font-bold text-sm">Send Broadcast message to {selectedUsers.length} contacts</p>
        <div className="flex flex-wrap gap-2">
          {selectedUsers.map((user) => (
            <ForwardToCard
              showRemove={false}
              className="!bg-[#24B7C933] !border-[#24B7C9]"
              key={user.id}
              id={user.id}
              label={user.label}
            />
          ))}
        </div>
      </div>
      <main className="flex flex-col gap-3">
        <form
          className="flex flex-col gap-6 "
          onSubmit={(e) => {
            e.preventDefault(); /* handle send */
          }}
        >
          <div className="relative">
            <label className="text-base font-medium text-[#566676] mb-1 block">Broadcast Message</label>
            <textarea
              className="w-full h-40 border border-gray-200 rounded-md p-3 resize-none focus:outline-none focus:ring-0 text-gray-700 text-sm"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="absolute bottom-4 right-4 flex gap-2 items-center">
              <button type="button" className="text-primary-blue-300 hover:text-primary-blue-400">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M7.49976 1.53906H12.4998C14.7049 1.53906 16.1602 2.01198 17.073 2.9248C17.9857 3.8376 18.4587 5.29228 18.4587 7.49707V12.4971C18.4587 14.7022 17.9858 16.1575 17.073 17.0703C16.1602 17.9831 14.7049 18.4561 12.4998 18.4561H7.49976C5.29496 18.456 3.84028 17.983 2.92749 17.0703C2.01466 16.1575 1.54175 14.7022 1.54175 12.4971V7.49707C1.54179 5.29215 2.01471 3.83759 2.92749 2.9248C3.84027 2.01202 5.29483 1.53911 7.49976 1.53906ZM7.49976 1.78906C5.54381 1.7891 4.06852 2.13144 3.10132 3.09863C2.13412 4.06583 1.79179 5.54112 1.79175 7.49707V12.4971C1.79175 14.453 2.13432 15.9283 3.10132 16.8955C4.06852 17.8627 5.54381 18.206 7.49976 18.2061H12.4998C14.4559 18.2061 15.9309 17.8628 16.8982 16.8955C17.8654 15.9283 18.2087 14.4532 18.2087 12.4971V7.49707C18.2087 5.54112 17.8654 4.06583 16.8982 3.09863C15.9309 2.13163 14.4556 1.78906 12.4998 1.78906H7.49976Z"
                    fill="#107FEF"
                    stroke="#107FEF"
                  />
                  <path
                    d="M12.9167 5.5C13.6739 5.5 14.2917 6.11781 14.2917 6.875C14.2917 7.63219 13.6739 8.25 12.9167 8.25C12.1596 8.25 11.5417 7.63219 11.5417 6.875C11.5417 6.11781 12.1596 5.5 12.9167 5.5ZM12.9167 5.75C12.2989 5.75 11.7917 6.25719 11.7917 6.875C11.7917 7.49281 12.2989 8 12.9167 8C13.5346 8 14.0417 7.49281 14.0417 6.875C14.0417 6.25719 13.5346 5.75 12.9167 5.75Z"
                    fill="#107FEF"
                    stroke="#107FEF"
                  />
                  <path
                    d="M7.08325 5.5C7.84044 5.5 8.45825 6.11781 8.45825 6.875C8.45825 7.63219 7.84044 8.25 7.08325 8.25C6.32606 8.25 5.70825 7.63219 5.70825 6.875C5.70825 6.11781 6.32606 5.5 7.08325 5.5ZM7.08325 5.75C6.46544 5.75 5.95825 6.25719 5.95825 6.875C5.95825 7.49281 6.46544 8 7.08325 8C7.70106 8 8.20825 7.49281 8.20825 6.875C8.20825 6.25719 7.70106 5.75 7.08325 5.75Z"
                    fill="#107FEF"
                    stroke="#107FEF"
                  />
                  <path
                    d="M10 16.2109C7.58333 16.2109 5.625 14.2443 5.625 11.8359C5.625 11.0776 6.24167 10.4609 7 10.4609H13C13.7583 10.4609 14.375 11.0776 14.375 11.8359C14.375 14.2443 12.4167 16.2109 10 16.2109ZM7 11.7109C6.93333 11.7109 6.875 11.7693 6.875 11.8359C6.875 13.5609 8.275 14.9609 10 14.9609C11.725 14.9609 13.125 13.5609 13.125 11.8359C13.125 11.7693 13.0667 11.7109 13 11.7109H7Z"
                    fill="#107FEF"
                  />
                </svg>
              </button>
              <div className="flex gap-x-2">
                <label htmlFor="attachment" className="flex items-center gap-2 cursor-pointer text-primary-blue-300 font-medium">
                  {/* <Paperclip size={20} /> */}
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M8.39478 6.70508C9.7411 5.35876 11.9409 5.35893 13.2874 6.70508C14.6338 8.05148 14.6338 10.2513 13.2874 11.5977L11.4377 13.4482L11.4348 13.4512C11.0824 13.8101 10.6289 13.9854 10.1663 13.9854C9.70917 13.9853 9.2469 13.808 8.90356 13.4648C8.56223 13.1235 8.37427 12.6744 8.37427 12.2012C8.37438 11.7254 8.56296 11.2709 8.89868 10.9414L8.89966 10.9424L10.0784 9.76367C10.0999 9.74217 10.1305 9.72854 10.1663 9.72852C10.2021 9.72852 10.2326 9.74218 10.2542 9.76367C10.2757 9.7852 10.2893 9.81572 10.2893 9.85156C10.2893 9.88741 10.2757 9.91793 10.2542 9.93945L9.07935 11.1143C8.78827 11.4053 8.62438 11.7901 8.62427 12.2012C8.62427 12.6062 8.78433 13.0057 9.08716 13.2959V13.2949C9.69127 13.8915 10.6607 13.8893 11.262 13.2881L13.1116 11.4385C14.3651 10.1849 14.365 8.15205 13.1116 6.89844C11.858 5.64484 9.82513 5.64484 8.57153 6.89844L6.55493 8.91504C6.0379 9.43207 5.74939 10.1164 5.74927 10.8428C5.74927 11.4761 5.96842 12.0888 6.37329 12.5752L6.55786 12.7754C6.57736 12.7967 6.58911 12.8264 6.58911 12.8604C6.589 12.8959 6.5763 12.9268 6.55493 12.9482C6.5334 12.9698 6.50192 12.9824 6.46606 12.9824C6.43039 12.9823 6.39964 12.9697 6.37817 12.9482C5.81482 12.3849 5.50807 11.6374 5.50806 10.835C5.50806 10.0325 5.81481 9.28505 6.37817 8.72168L8.39478 6.70508Z"
                      fill="#107FEF"
                      stroke="#107FEF"
                    />
                    <path
                      d="M7.49976 1.53906H12.4998C14.7049 1.53906 16.1602 2.01198 17.073 2.9248C17.9857 3.8376 18.4587 5.29228 18.4587 7.49707V12.4971C18.4587 14.7022 17.9858 16.1575 17.073 17.0703C16.1602 17.9831 14.7049 18.4561 12.4998 18.4561H7.49976C5.29496 18.456 3.84028 17.983 2.92749 17.0703C2.01466 16.1575 1.54175 14.7022 1.54175 12.4971V7.49707C1.54179 5.29215 2.01471 3.83759 2.92749 2.9248C3.84027 2.01202 5.29483 1.53911 7.49976 1.53906ZM7.49976 1.78906C5.54381 1.7891 4.06852 2.13144 3.10132 3.09863C2.13412 4.06583 1.79179 5.54112 1.79175 7.49707V12.4971C1.79175 14.453 2.13432 15.9283 3.10132 16.8955C4.06852 17.8627 5.54381 18.206 7.49976 18.2061H12.4998C14.4559 18.2061 15.9309 17.8628 16.8982 16.8955C17.8654 15.9283 18.2087 14.4532 18.2087 12.4971V7.49707C18.2087 5.54112 17.8654 4.06583 16.8982 3.09863C15.9309 2.13163 14.4556 1.78906 12.4998 1.78906H7.49976Z"
                      fill="#107FEF"
                      stroke="#107FEF"
                    />
                  </svg>
                </label>
                <input id="attachment" type="file" className="hidden" onChange={handleAttachment} />
                {attachment && (
                  <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <Paperclip size={14} /> {attachment.name}
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default BroadcastMessage;
