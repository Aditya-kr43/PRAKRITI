
import React from 'react'
import daily from '../../assets/daily.png'

const Left = () => {
  return (
    <div className='w-full h-[300px] sm:h-[400px] lg:w-1/2 lg:h-full bg-amber-500'>

      <img
        className='h-full w-full object-cover'
        src={daily}
        alt="Daily skincare serum"
      />

    </div>
  )
}

export default Left
