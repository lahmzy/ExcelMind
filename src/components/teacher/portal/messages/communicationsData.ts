import annet from "../../../../../public/images/brunneteAnnet.png"
import { MessagesCardProps } from "./CommunicationsCard";
import teacher from "../../../../../public/images/johson.png"
import { MailOpen, Mails, MessageCircleMore, Phone, Upload } from "lucide-react";
import { GoogleDrive } from 'iconsax-react'
import { Youtube } from 'iconsax-react'
import { DocumentUpload } from 'iconsax-react'
import { Link } from 'iconsax-react'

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

  export const directMessages = [
    {
      id: 1,
      text: "Good morning. Today, we’ll be learning about how to simplify fractions. Please let me know if you can hear me clearly and see the shared screen.",
      sender: "them",
      timestamp: "",
      imageUrl: teacher,
    },
    {
      id: 2,
      text: "Good morning, Mr. Smith! Yes, I can see and hear you. 😊",
      sender: "me",
      timestamp: "",
      imageUrl: annet,
    },
    {
      id: 3,
      text: "Good morning, sir! Ready to go!",
      sender: "me",
      timestamp: "",
      imageUrl: annet,
    },
  ];

  export const sendAs = [
    {
      label: "In app",
      value:"in-app",
     icon: Mails
    },
    {
      label: "Email",
      value:"email",
      icon: MailOpen
    },
    {
      label: "Whatsapp",
      value:"whatsapp",
      icon: MessageCircleMore
    },
    {
      label: "SMS",
      value:"sms",
      icon: Phone
    }
  ]

export const composeFooterIcons = [
  {
    name:"google-drive",
    icon:GoogleDrive
  },
  {
    name:"youtube",
    icon:Youtube
  },
  {
    name:"upload-document",
    icon:DocumentUpload
  },
  {
    name:"google-drive",
    icon:Link
  }
]
