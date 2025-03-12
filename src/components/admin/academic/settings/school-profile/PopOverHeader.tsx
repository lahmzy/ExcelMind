import React,{FC} from 'react'

 interface PopOverHeaderProps {
    title: string,
    subTitle?: string,
}

const PopOverHeader: FC<PopOverHeaderProps> = ({title,subTitle}) => {
  return (
    <header className=' flex flex-col gap-2'>
        <h3 className='font-bold text-md md:text-lg'>{title}</h3>
        <p className='md:text-sm font-medium text-xs text-[#8999A9]'>{subTitle}</p>
        <hr className='text-[#CDDBEA] h-2'></hr>
    </header>
  )
}

export default PopOverHeader