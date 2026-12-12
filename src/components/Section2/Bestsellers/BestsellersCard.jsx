
import React from 'react'
import { Heart, Star } from 'lucide-react'
import purifying from '../../../assets/purifying.png'
import glow from '../../../assets/glow.png'
import moisture from '../../../assets/moisture.png'
import sunscreem from '../../../assets/sunscream.png'

const BestsellersCard = () => {
  return (
    <div id='shop' className='w-full min-h-[70vh] bg-[#f0e7d5] px-4 sm:px-6 lg:px-10 py-10'>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6'>

        <div className='w-full bg-white rounded-3xl shadow-lg overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='relative w-full h-[260px] sm:h-[280px] lg:h-[300px] bg-[#EAE8D8] overflow-hidden'>
            <img
              src={purifying}
              alt="Purifying Cleanser"
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />

            <Heart className='absolute top-5 right-5 cursor-pointer' size={23} color='#f2f2eb'/>
          </div>

          <div className='px-4 sm:px-5 lg:px-6 py-5'>
            <h3 className='text-xl lg:text-2xl font-bold'>Purifying Cleanser</h3>
            <p className='text-[#3D4A3A] mt-2 text-sm sm:text-base'>
              Green Tea + Aloe · 120 ml
            </p>

            <div className='flex items-center gap-1 mt-3'>
              <div className='flex text-yellow-400'>
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
              </div>
              <span className='text-[#3D4A3A]'>(128)</span>
            </div>

            <div className='flex justify-between items-center mt-6'>
              <h3 className='text-lg sm:text-xl font-bold text-[#3D4A3A]'>₹1,299</h3>
              <button className='group-hover:scale-110 transition duration-500 cursor-pointer text-sm sm:text-base font-semibold underline underline-offset-4 text-[#3D4A3A]'>
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>


        <div className='w-full bg-white rounded-3xl shadow-lg overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='relative w-full h-[260px] sm:h-[280px] lg:h-[300px] bg-[#EAE8D8] overflow-hidden'>
            <img
              src={glow}
              alt="Glow Serum"
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />

            <Heart className='absolute top-5 right-5 cursor-pointer' size={23} color='#f2f2eb'/>
          </div>

          <div className='px-4 sm:px-5 lg:px-6 py-5'>
            <h3 className='text-xl lg:text-2xl font-bold'>Glow Serum</h3>
            <p className='text-[#3D4A3A] mt-2 text-sm sm:text-base'>
              Niacinamide + Vitamin C · 30 ml
            </p>

            <div className='flex items-center gap-1 mt-3'>
              <div className='flex text-yellow-400'>
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
              </div>
              <span className='text-[#3D4A3A]'>(312)</span>
            </div>

            <div className='flex justify-between items-center mt-6'>
              <h3 className='text-lg sm:text-xl font-bold text-[#3D4A3A]'>₹1,799</h3>
              <button className='group-hover:scale-110 transition duration-500 cursor-pointer text-sm sm:text-base font-semibold underline underline-offset-4 text-[#3D4A3A]'>
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>


        <div className='w-full bg-white rounded-3xl shadow-lg overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='relative w-full h-[260px] sm:h-[280px] lg:h-[300px] bg-[#EAE8D8] overflow-hidden'>
            <img
              src={moisture}
              alt="Hydra Moisturizer"
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />

            <Heart className='absolute top-5 right-5 cursor-pointer' size={23} color='#f2f2eb'/>
          </div>

          <div className='px-4 sm:px-5 lg:px-6 py-5'>
            <h3 className='text-xl lg:text-2xl font-bold'>Hydra Moisturizer</h3>
            <p className='text-[#3D4A3A] mt-2 text-sm sm:text-base'>
              Squalane + Hyaluronic Acid · 50 ml
            </p>

            <div className='flex items-center gap-1 mt-3'>
              <div className='flex text-yellow-400'>
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
              </div>
              <span className='text-[#3D4A3A]'>(96)</span>
            </div>

            <div className='flex justify-between items-center mt-6'>
              <h3 className='text-lg sm:text-xl font-bold text-[#3D4A3A]'>₹1,599</h3>
              <button className='group-hover:scale-110 transition duration-500 cursor-pointer text-sm sm:text-base font-semibold underline underline-offset-4 text-[#3D4A3A]'>
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>


        <div className='w-full bg-white rounded-3xl shadow-lg overflow-hidden group hover:-translate-y-2 transition duration-300'>

          <div className='relative w-full h-[260px] sm:h-[280px] lg:h-[300px] bg-[#EAE8D8] overflow-hidden'>
            <img
              src={sunscreem}
              alt="Daily Sunscreen"
              className='w-full h-full object-cover group-hover:scale-110 transition duration-500'
            />

            <Heart className='absolute top-5 right-5 cursor-pointer' size={23} color='#f2f2eb'/>
          </div>

          <div className='px-4 sm:px-5 lg:px-6 py-5'>
            <h3 className='text-xl lg:text-2xl font-bold'>Daily Sunscreen</h3>
            <p className='text-[#3D4A3A] mt-2 text-sm sm:text-base'>
              SPF 50 PA++++ · 50 ml
            </p>

            <div className='flex items-center gap-1 mt-3'>
              <div className='flex text-yellow-400'>
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
                <Star size={17} fill='currentColor' />
              </div>
              <span className='text-[#3D4A3A]'>(204)</span>
            </div>

            <div className='flex justify-between items-center mt-6'>
              <h3 className='text-lg sm:text-xl font-bold text-[#3D4A3A]'>₹1,499</h3>
              <button className='cursor-pointer text-sm sm:text-base font-semibold underline underline-offset-4 text-[#3D4A3A] group-hover:scale-110 transition duration-500'>
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default BestsellersCard
