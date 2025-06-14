import CustomSelect from '@/components/select/CustomSelect'
import { Button } from '@/components/ui/button'
import { Book, Information } from 'iconsax-react'
import React from 'react'
import { schoolCurriculumOptions } from '../data'
import CurriculumDisplayCard from './CurriculumDisplayCard'
import Link from 'next/link'

const CurriculumDisplay = () => {
  return (
    <div className=''>
      <header className='flex justify-end'>
        <Link href="/admin/academic/school-curriculum/add-curriculum">
        <Button className='flex items-center bg-primary-blue-300 text-background h-[39px] px-4 py-[10px]'>
            <Book size={16} color='#fff' />
            <span>Add New Curriculum</span>
        </Button>
        </Link>
      </header>
      <div className='flex items-center gap-3 p-3 rounded-[5px] bg-[#CFE5FC] mt-3'>
        <Information size={16} color="#094989" />
        <p className='text-sm font-medium'>Teachers have provided feedback on your uploaded curriculum. Review their comments to ensure alignment and make necessary adjustments.</p>
      </div>
      <main className='flex flex-col gap-4 mt-4'>
        <div className='flex'>
            <CustomSelect
        //  value={filterOptions?.date}
          name="class"
          options={schoolCurriculumOptions}
          label="Class:"
        //   onChange={(e) => handleFilterOptions("date", e.target.value)}
        />
        </div>
        <div>
            <CurriculumDisplayCard description='Curriculum for junior secondary school 1 First Term 2024' title='JSS 1 Educational Curriculum' content='This curriculum outlines the key subjects and learning objectives for Junior Secondary School 1, ensuring students build a strong foundation in core subjects such as Mathematics, English, Basic Science, and Social Studies. It includes ...' uploadedDate='2023-09-01' fileType='PDF' />
        </div>
      </main>
    </div>
  )
}

export default CurriculumDisplay
