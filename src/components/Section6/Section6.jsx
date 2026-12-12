
import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import face from '../../assets/face.png'
import cream from '../../assets/cream.png'
import body from '../../assets/body.png'
import facewash from '../../assets/facewash.png'

const Section6 = () => {
  return (
    <div id='journal' className='w-full bg-[#f0e7d5] px-6 md:px-15 py-16 lora'>

      <div className='text-center'>

        <p className='text-xs tracking-widest text-[#3D4A3A]'>
          THE PRAKRITI JOURNAL
        </p>

        <h2 className='text-3xl md:text-4xl font-bold text-[#3D4A3A] mt-3'>
          Stories for Your Skin.
        </h2>

      </div>


      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'>

        <div className='bg-white rounded-xl overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='h-52 overflow-hidden'>
            <img
              src={face}
              alt='Skincare routine'
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />
          </div>

          <div className='p-5'>
            <p className='text-[10px] tracking-widest text-[#777F2C]'>
              RITUALS  08.06.26
            </p>

            <h3 className='text-lg font-bold text-[#3D4A3A] mt-3'>
              How To Build a Simple Skincare Routine
            </h3>

            <a href='#' className='flex items-center gap-2 text-[10px] tracking-widest text-[#777F2C] mt-6'>
              READ ARTICLE <ArrowUpRight size={13}/>
            </a>
          </div>

        </div>


        <div className='bg-white rounded-xl overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='h-52 overflow-hidden'>
            <img
              src={cream}
              alt='Natural skincare ingredients'
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />
          </div>

          <div className='p-5'>
            <p className='text-[10px] tracking-widest text-[#777F2C]'>
              INGREDIENTS · 22.05.26
            </p>

            <h3 className='text-lg font-bold text-[#3D4A3A] mt-3'>
              5 Ingredients Your Skin Will Love
            </h3>

            <a href='#' className='flex items-center gap-2 text-[10px] tracking-widest text-[#777F2C] mt-6'>
              READ ARTICLE <ArrowUpRight size={13}/>
            </a>
          </div>

        </div>


        <div className='bg-white rounded-xl overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='h-52 overflow-hidden'>
            <img
              src={body}
              alt='Skincare products'
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />
          </div>

          <div className='p-5'>
            <p className='text-[10px] tracking-widest text-[#777F2C]'>
              SKIN HEALTH · 15.05.26
            </p>

            <h3 className='text-lg font-bold text-[#3D4A3A] mt-3'>
              Why Skin Barrier Care Matters
            </h3>

            <a href='#' className='flex items-center gap-2 text-[10px] tracking-widest text-[#777F2C] mt-6'>
              READ ARTICLE <ArrowUpRight size={13}/>
            </a>
          </div>

        </div>


        <div className='bg-white rounded-xl overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='h-52 overflow-hidden'>
            <img
              src={facewash}
              alt='Daily skincare products'
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />
          </div>

          <div className='p-5'>
            <p className='text-[10px] tracking-widest text-[#777F2C]'>
              RITUALS · 02.05.26
            </p>

            <h3 className='text-lg font-bold text-[#3D4A3A] mt-3'>
              Morning vs Evening Skincare
            </h3>

            <a href='#' className='flex items-center gap-2 text-[10px] tracking-widest text-[#777F2C] mt-6'>
              READ ARTICLE <ArrowUpRight size={13}/>
            </a>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Section6
