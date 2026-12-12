
import React from 'react'
import { Droplets, Sun, Heart, ShieldCheck } from 'lucide-react'

const Section3 = () => {
  return (
    <div className='min-h-[80vh] w-full bg-[#fcfaf7] lora px-5 sm:px-8 lg:px-15 py-12'>

      <div className='flex flex-col lg:flex-row lg:justify-between gap-10'>

        <div className='w-full lg:w-1/2 flex flex-col'>
          <h3 className='text-[#3D4A3A] tracking-widest font-semibold text-sm'>
            VISIBLE RESULTS
          </h3>

          <h4 className='text-[#4E5714] text-4xl sm:text-5xl mt-6 lg:mt-8 font-bold'>
            REAL RESULTS.<br/>
            REAL CONFIDENCE.
          </h4>

          <p className='text-[#3D4A3A] mt-5 lg:mt-7 text-sm sm:text-base max-w-xl'>
            Our formulas are designed to deliver visible improvements
            <br className='hidden sm:block'/>
            while keeping your routine simple, gentle, and effective.
          </p>
        </div>


        <div className='w-full lg:w-1/2 grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 lg:pt-20'>

          <div className='flex flex-col items-start gap-2'>
            <h3 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4E5714]'>95%</h3>
            <p className='text-[#3D4A3A] text-xs sm:text-sm'>
              noticed brighter, healthier-looking skin*
            </p>
          </div>

          <div className='flex flex-col items-start gap-2'>
            <h3 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4E5714]'>89%</h3>
            <p className='text-[#3D4A3A] text-xs sm:text-sm'>
              reported improved skin texture*
            </p>
          </div>

          <div className='flex flex-col items-start gap-2'>
            <h3 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4E5714]'>92%</h3>
            <p className='text-[#3D4A3A] text-xs sm:text-sm'>
              felt more hydrated*
            </p>
          </div>

        </div>
      </div>


      <div className='mt-10 lg:mt-12'>
        <hr className='border-0 h-[1.2px] bg-gray-600'/>
      </div>


      <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8'>

        <div className='flex flex-col items-center text-center p-4 sm:p-6 gap-2'>
          <Droplets color="#3D4A3A" size={25}/>
          <div className='flex flex-col'>
            <h3 className='font-bold text-lg sm:text-xl text-[#4E5714]'>Hydrating</h3>
            <p className='text-xs sm:text-sm'>Deep moisture for lasting comfort</p>
          </div>
        </div>

        <div className='flex flex-col items-center text-center p-4 sm:p-6 gap-2'>
          <Sun color="#3D4A3A" size={25}/>
          <div className='flex flex-col'>
            <h3 className='font-bold text-lg sm:text-xl text-[#4E5714]'>Brightening</h3>
            <p className='text-xs sm:text-sm'>Helps reveal natural radiance</p>
          </div>
        </div>

        <div className='flex flex-col items-center text-center p-4 sm:p-6 gap-2'>
          <Heart color="#3D4A3A" size={25}/>
          <div className='flex flex-col'>
            <h3 className='font-bold text-lg sm:text-xl text-[#4E5714]'>Calming</h3>
            <p className='text-xs sm:text-sm'>Smoothes the look of redness</p>
          </div>
        </div>

        <div className='flex flex-col items-center text-center p-4 sm:p-6 gap-2'>
          <ShieldCheck color="#3D4A3A" size={25}/>
          <div className='flex flex-col'>
            <h3 className='font-bold text-lg sm:text-xl text-[#4E5714]'>Protecting</h3>
            <p className='text-xs sm:text-sm'>Supports the skin barrier</p>
          </div>
        </div>

      </div>


      <div className='w-full text-xs text-center mt-8 lg:mt-10'>
        <p>*Based on a consumer perception study after 4 weeks of use.</p>
      </div>

    </div>
  )
}

export default Section3
