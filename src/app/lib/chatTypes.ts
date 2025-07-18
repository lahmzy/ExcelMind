import { StaticImageData } from "next/image";

export interface Sender {
  id: string;
  firstName?: string;
  lastName?: string;
}

export interface Message {
  id: string;
  senderId: string;
  sender: Sender;
  content: string;
  created_at: string;
  name: string;
  messages: [];
  time: string;
  image: StaticImageData | string;
  title: string;
  status: "unread" | "read" | "toRead" | "delivered" | "deliveredRead";
  unreadCount: number;
  type?: string;
  participants?: { userId: string, user: { firstName: string, lastName: string } }[]
}

export interface Participant {
  id: string;
  user: {
    firstName: string;
    lastName: string;
    id: string;
  }
  
}