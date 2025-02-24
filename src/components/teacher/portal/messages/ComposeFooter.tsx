import React from 'react'
import { GoogleDrive } from 'iconsax-react'
import { Youtube } from 'iconsax-react'
import { DocumentUpload } from 'iconsax-react'
import { Link } from 'iconsax-react'
import { composeFooterIcons } from './communicationsData'
import { Button } from '@/components/ui/button'

const ComposeFooter = () => {
  return (
   <footer className='py-4 bg-background border-t border-t-grey-300 mt-6 flex justify-between items-center'>
     <div className='flex gap-6 items-center'>
        {composeFooterIcons.map((item,index) => (
            <p key={index} className='border-[0.5px] flex items-center border-grey-300 justify-center bg-grey-50 w-12 h-12 rounded-full'>
                <span>{<item.icon color='#094989' size="26" />}</span>
            </p>
        ))}
     </div>
     <div className='flex gap-4'>
        <Button className='rounded-[5px] border  min-w-[89px] border-primary-blue-300 hover:text-background h-[39px] px-4 text-primary-blue-300 bg-background text-sm font-medium'>
            Cancel
        </Button>
        <Button className='rounded-[5px] h-[39px] py-1 min-w-[89px] px-4 text-background bg-primary-blue-300 text-sm font-medium'>
            Send
        </Button>
     </div>
   </footer>
  )
}

export default ComposeFooter