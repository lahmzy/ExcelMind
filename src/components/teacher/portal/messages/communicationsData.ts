import annet from "../../../../../public/images/brunneteAnnet.png"
import { MessagesCardProps } from "./CommunicationsCard";

export const messages:MessagesCardProps[] = [
    {
      id: "1",
      name: "Annette Black",
      message: "How are you doing? Ma",
      time: "7:01 AM",
      image: annet ,
      status: "unread", // unread | read | toRead
    },
    {
      id: "2",
      name: "John Donald",
      message: "Hello, how are you today?",
      time: "7:01 AM",
      image: annet ,
      status: "unread",
    },
    {
      id: "3",
      name: "Favor Gold",
      message: "How are you doing? Ma",
      time: "7:01 AM",
      image: annet,
      status: "delivered",
    },
    {
      id: "4",
      name: "Precision Lawal",
      message: "How are you doing? Ma",
      time: "7:01 AM",
      image: annet,
      status: "deliveredRead",
    },
  ];