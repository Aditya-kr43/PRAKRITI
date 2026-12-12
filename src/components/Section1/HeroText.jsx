
import React from 'react'
import { ShieldCheck, CircleCheck, Leaf, Recycle } from 'lucide-react'

const HeroText = () => {
  return (

    <div className='flex flex-col px-5 py-12 sm:px-8 md:px-12 lg:px-15 lg:py-15'>

      <h3 className='mt-5 md:mt-10 text-[#F2F1D2] tracking-widest font-semibold text-xs sm:text-sm lora'>
        BOTANICAL SKINCARE, CONSIDERED
      </h3>

      <h4 className='text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mt-6 md:mt-10 font-bold'>
        Healthy Skin. <br className='hidden sm:block'/>
        Confident You.
      </h4>

      <p className='text-[#F2F1D2] mt-5 md:mt-7 text-sm sm:text-base max-w-xl'>
        Clean, effective skincare powered by nature and backed by
        <br className='hidden md:block'/>
        thoughtful science.
      </p>

      <div className='flex flex-col sm:flex-row gap-4 sm:gap-5 mt-7 md:mt-10 tracking-widest'>

        <button className='bg-white cursor-pointer px-6 py-3 text-xs rounded-full text-black hover:scale-105 transition w-fit'>
          SHOP NOW
        </button>

        <button className='cursor-pointer text-xs bg-transparent border border-white px-6 py-3 rounded-full text-white hover:scale-105 transition w-fit'>
          EXPLORE INGREDIENTS
        </button>

      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 mt-12 md:mt-20 text-white'>

        <div className='flex items-center gap-2'>
          <ShieldCheck color="#f5f5f5" size={24} className='shrink-0'/>
          <div className='flex flex-col'>
            <h3 className='text-sm md:text-base'>Clean & Safe</h3>
            <p className='text-xs md:text-sm'>Gentle on skin, kind to nature</p>
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <CircleCheck color="#f5f5f5" size={24} className='shrink-0'/>
          <div className='flex flex-col'>
            <h3 className='text-sm md:text-base'>Clean & Safe</h3>
            <p className='text-xs md:text-sm'>Gentle on skin, kind to nature</p>
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <Leaf color="#f5f5f5" size={24} className='shrink-0'/>
          <div className='flex flex-col'>
            <h3 className='text-sm md:text-base'>Clean & Safe</h3>
            <p className='text-xs md:text-sm'>Gentle on skin, kind to nature</p>
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <Recycle color="#f5f5f5" size={24} className='shrink-0'/>
          <div className='flex flex-col'>
            <h3 className='text-sm md:text-base'>Clean & Safe</h3>
            <p className='text-xs md:text-sm'>Gentle on skin, kind to nature</p>
          </div>
        </div>

      </div>

    </div>
  )
}

export default HeroText
