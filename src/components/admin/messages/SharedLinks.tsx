import React, { FC } from 'react'
import Link from 'next/link'
import linkIcon from "../../../../public/images/linkIcon.png"
import { ArrowForwardSquare, Trash } from "iconsax-react";
import Image from 'next/image';

export interface SharedLinkProp {
    linkTitle: string,
    linkUrl:string
}

const SharedLinks:FC<SharedLinkProp> = ({linkTitle,linkUrl}) => {
  return (
    <div className="px-4 py-2 border border-grey-100 rounded-[5px] flex justify-between">
    <div className="flex gap-2">
      <Image
        width={24}
        height={24}
        src={linkIcon}
        alt="doc icon"
        className="w-6 h-6"
      />
      <div className="flex flex-col gap-1">
        <span className="inline-block font-medium text-xs text-em-black">{linkTitle}</span>
        <Link href="" className="text-grey-400 font-medium text-[10px]">{linkUrl}</Link>
      </div>
    </div>
    <div className="flex self-start gap-3">
      <ArrowForwardSquare size="16" color="#107FEF" />
      <Trash size="16" color="#DB4A35" />
    </div>
  </div>
  )
}

export default SharedLinks