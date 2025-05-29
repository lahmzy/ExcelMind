import React from 'react'
import TeachersRemark from './TeachersRemark'
import AddRemark from './AddRemark'

const Remarks = () => {
  return (
    <div className='flex gap-4 mt-4'>
      <TeachersRemark disabled />
      <AddRemark role="admin" />
    </div>
  )
}

export default Remarks
