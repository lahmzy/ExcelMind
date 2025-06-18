import { Messages } from 'iconsax-react'
import React,{useState} from 'react'
import AvailableCommentsCard from './AvailableCommentsCard'
import ControlledModal from '@/components/modal/ControlledModal';
import CommentModal from './CommentModal';

const AvailableComments = () => {

    const [modals, setModals] = useState(false);
    
      const handleOpenModal = (state: boolean) => {
         setModals(state);
      };

  return (
    <div className='bg-background flex flex-col gap-4 px-4 py-6 rounded-[10px]'>
      <header className='flex gap-2 border-b border-b-[#F2F5F8] pb-2 items-center'>
        <Messages size={16} color='#302F37' />
        <h3 className='text-em-black font-medium text-sm'>Available Comments</h3>
      </header>
       <main className='flex flex-col gap-4'>
           <AvailableCommentsCard handleOpenModal={handleOpenModal} avatarUrl="" name="Jacob Jones" commentDate="24-08-2025" comment="The lesson sequence for Geometry seems a bit rushe... " />
           <AvailableCommentsCard handleOpenModal={handleOpenModal}  avatarUrl="" name="Jacob Jones" commentDate="24-08-2025" comment="The lesson sequence for Geometry seems a bit rushe... " />
        </main>
        <footer className='mt-3 flex justify-end'>
            <span className='inline-block text-primary-blue-300 font-medium text-xs'> View All Comments</span>
        </footer>
         <ControlledModal
        open={modals}
        handleOpen={(state) => handleOpenModal(state)}
        content={
        <CommentModal title='Mathematics Curriculum - Junior Secondary School 1' avatarUrl="" name="Jacob Jones" commentDate="24-08-2025" comment="The lesson sequence for Geometry seems a bit rushed. Can we extend it by a week to allow more practice sessions?" />
        }
      />
    </div>
  )
}

export default AvailableComments
