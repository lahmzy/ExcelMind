// MessageActions.tsx
'use client'
import React, { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import useUserInfo from '@/hooks/useUserInfo';

interface MessageActionsProps {
  onReply?: () => void;
  onReact?: () => void;
  onDelete?: () => void;
  user?: boolean
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  onReply,
  onReact,
  onDelete,
  user
}) => {
  const [isOpen, setIsOpen] = useState(false);
  

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 rounded-full hover:bg-gray-200"
      >
        <MoreHorizontal size={16} />
      </button>

      {isOpen && (
        <div className="absolute text-slate-700 right-0 z-10 mt-2 w-32 origin-top-right rounded-md bg-white border border-gray-200 shadow-lg">
          <button
            onClick={() => {
              onReply();
              setIsOpen(false);
            }}
            className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100"
          >
            Reply
          </button>
          <button
            onClick={() => {
              onReact();
              setIsOpen(false);
            }}
            className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100"
          >
            React
          </button>
        {user &&  <button
            onClick={() => {
              onDelete();
              setIsOpen(false);
            }}
            className="block w-full px-4 py-2 text-sm text-left text-red-600 hover:bg-gray-100"
          >
            Delete 
          </button>}
        </div>
      )}
    </div>
  );
};
