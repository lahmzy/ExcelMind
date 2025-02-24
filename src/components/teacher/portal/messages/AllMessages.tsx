import React from 'react'
import {messages} from "./communicationsData"
import CommunicationsCard from "./CommunicationsCard"

const AllMessages = () => {
  return (
    <div className='flex flex-col'>
        {messages.map((item,index)=> (
            <CommunicationsCard key={index} {...item} />
        ))}
    </div>
  )
}

export default AllMessages