import React from 'react'
import { ClipboardText } from 'iconsax-react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Setting2 } from 'iconsax-react';

const SetupAttendance  = () => {
  return (
    <div className="min-h-[469px] mt-16 flex flex-col gap-8 items-center justify-center border border-grey-200 rounded-[10px]">
      <main className="flex flex-col gap-3 items-center">
        <ClipboardText size="60" color="#094989" />
        <h4 className="text-lg font-bold text-em-blac">Set Up Attendance Rules to Record Staff Presence & Punctuality</h4>
        <p className="text-grey-500 font-base font-normal text-center">
          To effectively monitor staff attendance and punctuality, you need to set up attendance rules that define when staff
          should check in and how the system records their presence. These rules help automate attendance tracking, reduce manual
          effort, and ensure accurate records.
        </p>
      </main>
      <Link href="/admin/attendance/attendance-configuration">
        <Button className='flex gap-2 items-center h-[39px] px-4 bg-primary-blue-300'>
          <Setting2 size={16} color='#fff' />
          <span className="inline-block text-background font-medium text-sm">Set up attendance</span>
        </Button>
      </Link>
    </div>
  );
}

export default SetupAttendance