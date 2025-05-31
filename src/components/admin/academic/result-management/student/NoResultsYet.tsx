import React, { FC } from 'react'
import { Book1 } from 'iconsax-react';
interface NoResultsYetProp {
    headers?: string[];
    isLoading?: boolean;
}

const NoResultsYet:FC<NoResultsYetProp> = ({headers,isLoading}) => {
  return (
     <div>
          <header className="flex items-center justify-around bg-grey-200 rounded-t-xl">
            {headers?.map((item, index) => (
              <p className="text-grey-500 font-medium text-sm leading-[18.9px] rounded-t-xl px-4 py-4" key={index}>
                {item}
              </p>
            ))}
          </header>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center min-h-[200px]">Loading table details</div>
          ) : (
            <main className="flex flex-col items-center justify-center min-h-[200px] border-x border-x-grey-200">
              <div className="flex flex-col gap-2 items-center">
                <Book1 size={24} color="#8999A9" />
                <span className="text-base font-normal text-grey-400">No Results Yet</span>
              </div>
            </main>
          )}
        </div>
  )
}

export default NoResultsYet
