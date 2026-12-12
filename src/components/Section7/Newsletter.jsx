
import React from 'react'
import { ArrowRight } from 'lucide-react'

const Newsletter = () => {
  return (
    <div className='w-full bg-[#EEF0D2] px-6 py-20 flex flex-col items-center text-center'>

      <h2 className='text-3xl md:text-4xl font-bold text-[#3D4A3A]'>
        A Little More Glow, Delivered.
      </h2>

      <p className='text-sm text-[#3D4A3A] mt-4 max-w-xl leading-6'>
        Join the Prakriti community for rituals, ingredient insights,
        new launches, and exclusive offers.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
        }}
        className='flex flex-col sm:flex-row gap-3 mt-8 w-full max-w-xl'
      >

        <input
          type='email'
          required
          placeholder='Your email address'
          className='flex-1 bg-[#FCFAF7] rounded-full px-6 py-4 text-sm outline-none text-[#3D4A3A] placeholder:text-[#999]'
        />

        <button
          type='submit'
          className='bg-[#4E5714] cursor-pointer text-white px-8 py-4 rounded-full text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-[#3D4A3A] transition'
        >
          JOIN PRAKRITI
        </button>

      </form>

      <p className='text-[10px] text-[#3D4A3A] mt-5'>
        By joining, you agree to receive updates from us.
      </p>

    </div>
  )
}

export default Newsletter
