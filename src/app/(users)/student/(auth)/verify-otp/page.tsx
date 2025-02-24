"use client"

import VerifyEmailForm from '@/components/student/auth/VerifyEmailForm'
import React,{useEffect,useState} from 'react'
import StudentAuthLogo from "@/components/student/auth/StudentAuthLogo";
import { Button } from '@/components/ui/button';
import useLocalStorage from '@/hooks/useLocalStorage';


const VerifyOtpPage = () => {
    const { getItem } = useLocalStorage();

    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
      setEmail(getItem("email"));
    }, []);
  return (
    <div className="bg-background lg:py-8 lg:pr-12 pt-8 pb-16 px-8 rounded-[20px] lg:max-w-[539px] w-full border border-grey-200 custom-shadow">
    <header className="flex flex-col items-center">
      <StudentAuthLogo />
      <div className="flex flex-col gap-2 item-center text-center mt-6">
        <h2 className="font-bold lg:text-2xl text-em-black text-[20px]">Verification Code</h2>
        <p className="text-grey-500 font-normal lg:text-base text-sm">
        Enter the 6-digit verification code sent to
        </p>
        <p className='font-bold text-em-black text-lg lg:text-base'>{email}</p>
      </div>
    </header>
    <VerifyEmailForm />
  </div>
  )
}

export default VerifyOtpPage