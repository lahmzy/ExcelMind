import { useEffect, useMemo } from "react";
import { useMutation } from "@apollo/client";
import { MARK_AS_READ } from "@/hooks/graphql/mutations/chat/mutation";
import useUserInfo from "@/hooks/useUserInfo";

// --- Define proper types ---
type MessageStatus = {
  userId: string;
  readAt: string | null;
};

type MessageType = {
  id: string;
  senderId: string;
  statuses: MessageStatus[];
};

type UseMarkMessagesAsReadProps = {
  messages: MessageType[];
  refetch: () => void | Promise<void>;
};

export default function useMarkMessagesAsRead(
  messages: MessageType[],
  refetch: (...args: any[]) => Promise<any>
) {
  const [markAsRead] = useMutation(MARK_AS_READ);
  const user = useUserInfo();

  // --- Compute unread message IDs for this user ---
  const unreadMessageIds = useMemo(() => {
    if (!messages?.length || !user?.userId) return [];

    return messages
      .filter(
        (msg) =>
          msg.senderId !== user.userId &&
          msg.statuses?.some(
            (status) =>
              status.userId === user.userId && status.readAt === null
          )
      )
      .map((msg) => msg.id);
  }, [messages, user?.userId]);

  useEffect(() => {
    if (unreadMessageIds.length === 0) return;

    let isActive = true;

    const markAllAsRead = async () => {
      try {
        await Promise.all(
          unreadMessageIds.map((id) =>
            markAsRead({
              variables: { messageId: id },
            })
          )
        );
        if (isActive) {
          await refetch?.();
          console.log("All messages marked as read");
        }
      } catch (error) {
        if (isActive) {
          console.error("Error marking messages as read:", error);
        }
      }
    };

    markAllAsRead();

    // Cleanup: cancel updates if component unmounts
    return () => {
      isActive = false;
    };
  }, [unreadMessageIds, markAsRead, refetch]);

  // Optionally, return unread count or similar info if needed:
  // return unreadMessageIds.length;
}
