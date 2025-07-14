import React from 'react'
// import {messages} from "./communicationsData"
import CommunicationsCard from "./CommunicationsCard"
import { Message } from '@/app/lib/chatTypes'

const AllMessages = ({messages}) => {
  return (
    <div className='flex flex-col'>
        {messages.map((item: Message,index: number)=> (
            <CommunicationsCard key={index} {...item} />
        ))}
    </div>
  )
}

export default AllMessages