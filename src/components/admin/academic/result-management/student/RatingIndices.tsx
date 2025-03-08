import React from 'react'

const ratingIndices = [
    {
      value: "5",
      description: "Maintain Excellent degree of observable traits",
    },
    {
      value: "4",
      description: "Maintain high level of observable traits",
    },
    {
      value: "3",
      description: "Maintain an average level of observable traits",
    },
    {
      value: "2",
      description: "Maintain a fair level of observable traits",
    },
    {
      value: "1",
      description: "Maintain a poor level of observable traits",
    },
  ];

const RatingIndices = () => {
  return (
    <div className='bg-background px-3 py-[15.6px] rounded-sm'>
      <h3 className='border-b pb-2 border-b-gray-200 text-sm text-em-black font-medium'>Rating Indices</h3>
      <div className='flex flex-col gap-2 py-2'>
        {ratingIndices.map((item,index) => (
            <div key={index} className='flex items-center gap-1 '>
                <dt className='font-normal text-grey-500 text-sm'>{item.value} -</dt>
                <dd className='font-normal text-grey-500 text-sm'>{item.description}</dd>
            </div>
        ))}
      </div>
    </div>
  )
}

export default RatingIndices
