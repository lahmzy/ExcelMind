"use client"

import React from 'react'
import StepHeader from '@/components/admin/dashboard/school-setup/StepHeader';
import { InfoCircle } from 'iconsax-react';
import AttendanceConfigurationForm from '@/components/admin/hr-administration/staff-attendance/AttendanceConfigurationForm';
import { FormType } from '@/components/admin/hr-administration/staff-attendance/AttendanceConfigurationForm';
import { ADMIN_UPSERT_STAFF_ATTENDANCE_CONFIG } from '@/hooks/graphql/mutations/admin/hr-administaration/mutation';
import { useMutation } from '@apollo/client';
import { toast } from 'sonner';
import { convertTo12HourFormat } from '@/lib/utils';
import { MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';

const Page = () => {

  const router = useRouter()

  const [upsertAttendanceConfig, { loading: upsertLoading }] = useMutation(ADMIN_UPSERT_STAFF_ATTENDANCE_CONFIG, {
      onCompleted: (data) => {
        toast.success(data.admin_upsertStaffAttendanceConfig.message);
        router.push("/admin/hr-administration/staff-attendance")
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });

   const handleSubmit = async (formData: FormType) => {
      
 

    const mappedConfigs = formData?.configs?.map((item, index) => {
      
      return {
        category: index === 0 ? "TEACHER" : "OTHER",
        attendanceStartTime: convertTo12HourFormat(item.attendanceStartTime),
        attendanceEndTime: convertTo12HourFormat(item.attendanceEndTime),
        lateMarkingStartTime: convertTo12HourFormat(item.lateMarkingStartTime),
        lateMarkingEndTime: convertTo12HourFormat(item.lateMarkingEndTime)
       
      };
    });


       await upsertAttendanceConfig({
            variables: {
              input: {
                configs: mappedConfigs
              },
            },
          });
    };

  return (
    <section className="w-full mt-8 px-[54px]">
      <StepHeader
        name="Attendance Configuration"
        formId="attendanceConfiguration"
        submitText="Save Settings"
        isSubmitting={upsertLoading}
        
      />
      <main className="max-w-[956px] flex flex-col justify-center p-8 bg-[#DBE5F0] rounded-[20px] border border-grey-100 mx-auto mt-8">
        {/* <div className='p-6 bg-primary-blue-100 flex flex-col gap-2'>
          <header className='flex items-center gap-2'>
            <InfoCircle size={20} color="#094989" />
            <h4 className="text-foreground font-bold text-lg">Automated and Manual Attendance Tracking</h4>
          </header>
          <p className="text-em-black font-normal text-base leading-normal">
            Teacher attendance will be tracked automatically when they log in to their platform daily. However, attendance for
            other staff members will need to be entered manually by the admin.
          </p>
        </div> */}
        <AttendanceConfigurationForm onSubmit={handleSubmit} />
      </main>
    </section>
  );
}

export default Page