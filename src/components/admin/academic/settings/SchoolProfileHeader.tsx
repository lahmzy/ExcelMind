import { StaticImageData } from 'next/image'
import React,{FC} from 'react'
import { User } from '@/hooks/graphql/queries/useCurrenUser'
import  Image  from 'next/image'


interface SchoolProfileHeaderProps {
    user: User|null
}

const SchoolProfileHeader:FC<SchoolProfileHeaderProps> = ({user}) => {
  return (
    <div className="flex items-center gap-4 mb-8 border-b p-5">
          <Image
            src={user?.avatarUrl || "/images/avatar.png"}
            alt="School Logo"
            width={64}
            height={64}
            className="rounded-full"
          />

          <div>
            <h2 className="text-lg font-semibold capitalize">{user?.schoolName || "NA"}</h2>
            <p className="text-sm text-gray-600">Lagos, Nigeria</p>
            <a href="https://www.edulynschool.com" className="text-sm text-blue-600 hover:underline">
              {user?.email || "edulynschool.com"}
            </a>
          </div>
        </div>
  )
}

export default SchoolProfileHeader