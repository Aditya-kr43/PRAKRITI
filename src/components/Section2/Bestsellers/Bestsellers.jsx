
import React from 'react'

const Bestsellers = () => {
  return (

    <div className='w-full min-h-[30vh] bg-[#f0e7d5] flex flex-col px-5 py-12 sm:px-8 md:px-12 lg:px-15'>

      <h3 className='text-[#3D4A3A] tracking-widest font-semibold text-xs sm:text-sm lora'>
        OUR BESTSELLERS
      </h3>

      <h4 className='text-[#111] text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-5 md:mt-8 font-bold'>
        Glow Naturally.<br/>
        Every Day.
      </h4>

      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-6'>

        <p className='text-[#3D4A3A] mt-5 md:mt-7 text-sm sm:text-base'>
          Thoughtfully formulated essentials that hydrate, protect,
          <br className='hidden md:block'/>
          and reveal your skin's natural radiance.
        </p>

        <button className='cursor-pointer text-xs bg-transparent border border-[#3D4A3A] px-6 py-3 rounded-full text-[#3D4A3A] hover:scale-105 transition w-fit'>
          EXPLORE INGREDIENTS
        </button>

      </div>

    </div>

  )
}

export default Bestsellers
