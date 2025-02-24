import Image, { StaticImageData } from 'next/image'
import React, { FC } from 'react'

interface UserListProps {
 imageUrl: StaticImageData
 name:string
 role:string
}

const UserList:FC<UserListProps> = ({imageUrl,name,role}) => {
  return (
    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md">
    <Image
      src={imageUrl} // Placeholder avatar
      alt="alt image"
      className="w-8 h-8 rounded-full"
    />
    <div>
      <p className="font-medium">{name}</p>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  </div>
  )
}

export default UserList