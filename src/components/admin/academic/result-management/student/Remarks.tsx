import React from 'react'
import TeachersRemark from './TeachersRemark'
import AddRemark from './AddRemark'

const Remarks = () => {
  return (
    <div className='flex gap-4 mt-4'>
      <TeachersRemark />
      <AddRemark />
    </div>
  )
}

export default Remarks
