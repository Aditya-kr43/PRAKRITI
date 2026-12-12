
import React from 'react'
import Left from './Left'
import Right from './Right'

const Section4 = () => {
  return (
    <div id='ingrients' className='min-h-screen w-full flex items-center justify-center px-4 sm:px-8 lg:px-14 py-10 sm:py-12 lg:py-16 bg-[#f0e7d5] lora'>

      <div className='w-full min-h-[auto] lg:h-[550px] flex flex-col lg:flex-row overflow-hidden rounded-2xl'>

        <Left/>
        <Right/>

      </div>

    </div>
  )
}

export default Section4
