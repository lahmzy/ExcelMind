import React,{FC, useEffect} from 'react'
import { Button } from '@/components/ui/button'
import checkCircle from "../../../../../../public/icons/check-circle.svg"
import Image from 'next/image'
import Link from 'next/link'
import useChangePassword from '@/store/change-school-password-store'

interface SuccessPopOverProps {
 passwordChangedSuccess?:boolean
}

const SuccessPopOver:FC<SuccessPopOverProps> = ({passwordChangedSuccess}) => {

   const {setEmailChange} = useChangePassword()

   useEffect(()=>{setEmailChange(false)},[setEmailChange])
  return (
    <div className='flex flex-col items-center py-12'>
        <main className='flex flex-col items-center gap-3'>
        <Image src={checkCircle} alt='check-circle' width={48} height={48} />
        <p>{passwordChangedSuccess ? "Password Changed Successfully" : "Email Changed Successfully"}</p>
        </main>
        <Link href="/admin/academic/settings"><Button className="bg-custom-blue mt-6 text-white  md:text-base text-sm px-3 lg:px-5 py-2 md:h-11 h-9 rounded-md ">Go to Profile</Button></Link>
    </div>
  )
}

export default SuccessPopOver