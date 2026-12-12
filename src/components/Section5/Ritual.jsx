
import React from 'react'
import { ArrowRight } from 'lucide-react'

const Ritual = () => {
  return (
    <div className='w-full bg-[#EEF0D2] px-6 md:px-15 py-16'>

      <div className='flex justify-between items-center'>
        <div>
          <h3 className='text-[#3D4A3A] tracking-widest text-xs font-semibold'>
            YOUR RITUAL
          </h3>

          <h2 className='text-[#4E5714] text-3xl md:text-4xl font-bold mt-3'>
            Build Your Ritual.
          </h2>

          <p className='text-[#3D4A3A] text-sm mt-2'>
            A simple routine designed around what your skin needs.
          </p>
        </div>

        <button className='cursor-pointer hidden md:flex items-center gap-2 bg-[#4E5714] text-white text-xs px-6 py-3 rounded-full hover:bg-[#3D4A3A] transition'>
          BUILD MY ROUTINE
          <ArrowRight size={15}/>
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-10'>

        <div className='bg-[#FCFAF7] rounded-xl p-7 hover:-translate-y-2 transition duration-300'>
          <p className='text-xs text-[#777F2C]'>01</p>
          <h3 className='text-2xl font-bold text-[#3D4A3A] mt-3'>
            Cleanse
          </h3>
          <p className='text-sm text-[#3D4A3A] mt-2'>
            Purify without stripping.
          </p>
        </div>

        <div className='bg-[#FCFAF7] rounded-xl p-7 hover:-translate-y-2 transition duration-300'>
          <p className='text-xs text-[#777F2C]'>02</p>
          <h3 className='text-2xl font-bold text-[#3D4A3A] mt-3'>
            Treat
          </h3>
          <p className='text-sm text-[#3D4A3A] mt-2'>
            Target your skin concerns.
          </p>
        </div>

        <div className='bg-[#FCFAF7] rounded-xl p-7 hover:-translate-y-2 transition duration-300'>
          <p className='text-xs text-[#777F2C]'>03</p>
          <h3 className='text-2xl font-bold text-[#3D4A3A] mt-3'>
            Hydrate & Protect
          </h3>
          <p className='text-sm text-[#3D4A3A] mt-2'>
            Lock in moisture and protect your skin.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Ritual
