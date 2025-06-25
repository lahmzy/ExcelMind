import React from 'react'
import { ClipboardText } from 'iconsax-react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Setting2,DocumentUpload } from 'iconsax-react';

const NoCurriculumYet = () => {
  return (
    <div className="min-h-[469px] my-16 flex flex-col gap-8 items-center justify-center border border-grey-200 rounded-[10px]">
      <main className="flex flex-col gap-3 items-center">
        <ClipboardText size="60" color="#094989" />
        <h4 className="text-lg font-bold text-em-black text-center">No curriculum uploaded for this class yet. Upload documents, define subjects, and help teachers align their lesson plans seamlessly.</h4>
        <p className="text-grey-500 font-base font-normal text-center">
         No curriculum uploaded for this class yet. Upload documents, define subjects, and help teachers align their lesson plans seamlessly.
        </p>
      </main>
      <Link href="/admin/academic/school-curriculum/add-curriculum">
        <Button className='flex gap-2 items-center h-[39px] px-4 bg-primary-blue-300'>
          <DocumentUpload size={16} color='#fff' />
          <span className="inline-block text-background font-medium text-sm">Upload Curriculum</span>
        </Button>
      </Link>
    </div>
  );
}

export default NoCurriculumYet