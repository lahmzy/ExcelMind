import annetBlack from "../../../../public/images/annetBlack.png";
import adamson from "../../../../public/images/johson.png";
import { ForwardToProps } from "./ForwardToCard";
import { MessagesCardProps } from "./MessagesCard";
import { SharedFilesProps } from "./SharedFiles";
import { SharedLinkProp } from "./SharedLinks";

export const messages: MessagesCardProps[] = [
  {
    id: 1,
    name: "Annette Black",
    message: "Hello, how are you today?",
    time: "7:01 AM",
    image: annetBlack,
    status: "unread", // unread | read | toRead
  },
  {
    id: 2,
    name: "John Donald",
    message: "Hello, how are you today?",
    time: "7:01 AM",
    image: annetBlack,
    status: "read",
  },
  {
    id: 3,
    name: "Favor Gold",
    message: "You! Hi, I hope you are okay, I noticed...",
    time: "7:01 AM",
    image: annetBlack,
    status: "delivered",
  },
  {
    id: 4,
    name: "Precision Lawal",
    message: "You! Hi, I hope you are okay, I noticed...",
    time: "7:01 AM",
    image: annetBlack,
    status: "deliveredRead",
  },
  {
    id: 5,
    name: "Dummy Nui",
    message: "Hi, I hope you are okay, I noticed you...",
    time: "7:01 AM",
    image: annetBlack,
    status: "read",
  },
];

export const sharedFiles: SharedFilesProps[] = [
  {
    fileType: "zip",
    desc: "2 MB Shared on 26/1/2025 PDF",
  },
  {
    fileType: "pdf",
    desc: "2 MB Shared on 26/1/2025 PDF",
  },
  {
    fileType: "doc",
    desc: "2 MB Shared on 26/1/2025 PDF",
  },
];

export const sharedLink: SharedLinkProp[] = [
  {
    linkUrl: "https://Workbook.com . Shared on 26/1/2025",
    linkTitle: "Workbook.in",
  },
  {
    linkUrl: "https://Maths.com/rftu-2345-yuikddee.com. Shared on 26/1/2025",
    linkTitle: "Maths.com",
  },
];

export const directMessages = [
  { id: 1, text: "Good morning, Mr. Smith! Yes, I can see and hear you.", sender: "me", timestamp: "11:43 PM" },
  { id: 2, text: "Good morning, sir! Ready to go!", sender: "me", timestamp: "11:43 PM" },
  { id: 3, text: "Good morning, Mr. Smith! Yes, I can see and hear you.", sender: "them", timestamp: "11:43 PM" },
  { id: 4, text: "Good morning, sir! Ready to go!", sender: "them", timestamp: "11:43 PM" },
];

export const studentsList = [
  { id: "1", label: "Joshua Adamson", avatar: adamson },
  { id: "2", label: "Chibuike Adeyemi", avatar: adamson },
  { id: "3", label: "Blessing Adebayo", avatar: adamson },
  { id:"4", label: "Joshua Adamson", avatar: adamson },
  { id: "5", label: "Joshua Adamson", avatar: adamson },
  { id: "6", label: "Joshua Adamson", avatar: adamson },
  { id: "7", label: "Joshua Adamson", avatar: adamson },
  
];
