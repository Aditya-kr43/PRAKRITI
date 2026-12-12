
import React from 'react'
import { BadgeCheck } from 'lucide-react'

const Right = () => {
  return (
    <div className='w-full lg:w-1/2 min-h-full bg-[#777f2c]'>

      <div className='flex flex-col px-5 py-8 sm:px-8 sm:py-10 lg:p-12 xl:p-15'>

        <h3 className='text-[#F2F1D2] tracking-widest text-xs sm:text-sm'>
          THE GLOW SERUM
        </h3>

        <h4 className='text-white text-3xl sm:text-4xl lg:text-3xl xl:text-4xl mt-5 sm:mt-8 font-bold'>
          Your Daily Dose<br/>
          of Luminosity.
        </h4>

        <p className='text-[#F2F1D2] mt-5 sm:mt-7 text-sm'>
          Our formulas are designed to deliver visible improvements
          <br className='hidden xl:block'/>
          while keeping your routine simple, gentle, and effective.
        </p>

        <p className='text-[#F2F1D2] mt-6 text-sm flex items-start gap-2'>
          <BadgeCheck size={17} className='shrink-0' color="#F2F1D2"/>
          Brightens the appearance of dull skin
        </p>

        <p className='text-[#F2F1D2] mt-3 text-sm flex items-start gap-2'>
          <BadgeCheck size={17} className='shrink-0' color="#F2F1D2"/>
          Helps improve uneven texture
        </p>

        <p className='text-[#F2F1D2] mt-3 text-sm flex items-start gap-2'>
          <BadgeCheck size={17} className='shrink-0' color="#F2F1D2"/>
          Lightweight and fast absorbing
        </p>

        <div className='flex flex-col sm:flex-row gap-4 sm:gap-5 mt-8 tracking-widest'>

          <button className='cursor-pointer bg-white px-6 py-3 rounded-full text-black text-xs sm:text-sm hover:scale-105 transition w-fit'>
            ADD TO BAG ₹1,799
          </button>

          <button className='cursor-pointer bg-transparent border border-white px-6 py-3 rounded-full text-white text-xs sm:text-sm hover:scale-105 transition w-fit'>
            LEARN MORE
          </button>

        </div>

      </div>

    </div>
  )
}

export default Right
