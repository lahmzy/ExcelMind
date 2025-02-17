"use client"

import MessagingIntro from '@/components/admin/messages/MessagingIntro'
import React,{useState} from 'react'
import Messages from '../../../../../../components/admin/messages/Messages'


const MessagesPage = () => {

  const [StartMessaging,setStartMessing] = useState(false)
  
  const handleClick = () => {
    setStartMessing(true)
  }
  return (
    <section className='px-10 py-6'>
      {StartMessaging ? <Messages /> : <MessagingIntro handleClick={handleClick} />}
    </section>
  )
}

export default MessagesPage