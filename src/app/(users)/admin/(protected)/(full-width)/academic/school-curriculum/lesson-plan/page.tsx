"use client"

import React from 'react'
import StepHeader from '@/components/admin/dashboard/school-setup/StepHeader'
import LessonPlanConfigurationForm, { FormType } from '@/components/admin/academic/school-curriculum/lesson-plan/LessonPlanConfigurationForm'

const handleSubmit = async (formData: FormType) => {
 console.log(formData)
}

const Page = () => {
  return (
    <section className="w-full mt-8 px-[54px]">
         <StepHeader name="Lesson Plan Configuration" formId="lessonPlan" submitText="Save Settings" isSubmitting={false} />
         <main className="max-w-[956px] flex flex-col justify-center p-8 bg-[#DBE5F0] rounded-[20px] border border-grey-100 mx-auto mt-8">
           <LessonPlanConfigurationForm  onSubmit={handleSubmit} />
         </main>
       </section>
  )
}

export default Page
