
import React from 'react'
import { ArrowRight } from 'lucide-react'
import face2 from '../../assets/face2.png'

const Skincare = () => {
  return (
    <div id='story' className='w-full bg-[#f0e7d5] px-6 md:px-15 py-12'>

      <div className='w-full min-h-[380px] flex flex-col md:flex-row rounded-2xl overflow-hidden'>

        <div className='w-full md:w-1/2 bg-[#777F2C] p-8 md:p-12 flex flex-col justify-center'>

          <h2 className='text-white text-3xl md:text-4xl font-bold'>
            Skincare that Cares
            <br/>
            For You and the Planet.
          </h2>

          <p className='text-[#F2F1D2] text-sm mt-5 leading-7'>
            Born from a belief that effective skincare should feel good,
            work well, and do a little more for the planet.
          </p>

          <button className='cursor-pointer bg-[#FCFAF7] text-[#4E5714] text-xs tracking-widest px-6 py-3 rounded-full mt-7 w-fit flex items-center gap-2 hover:scale-105 transition'>
            DISCOVER OUR STORY
            <ArrowRight size={14}/>
          </button>

        </div>

        <div className='w-full md:w-1/2 min-h-[300px] overflow-hidden'>

          <img
            src={face2}
            alt='Natural skincare products'
            className='w-full h-full min-h-[300px] object-cover'
          />

        </div>

      </div>

    </div>
  )
}

export default Skincare
