import React from 'react'


const Footer = () => {
  return (
    <footer className='w-full bg-[#777F2C] text-[#F2F1D2] px-6 md:px-15 py-14'>

      <div className='flex flex-col md:flex-row justify-between gap-12'>

        <div className='w-full md:w-1/2'>

          <h2 className='text-2xl tracking-widest font-serif'>
            PRAKRITI
          </h2>

          <h3 className='text-3xl md:text-4xl font-bold mt-8'>
            Rooted in Nature.
            <br/>
            Made for Your Skin.
          </h3>

          <div className='flex items-center gap-5 mt-8'>

            <a href='#' aria-label='Instagram' className='hover:text-white transition'>
          
            </a>

            <a href='#' aria-label='Facebook' className='hover:text-white transition'>
           
            </a>

            <a href='#' aria-label='YouTube' className='hover:text-white transition'>
           
            </a>

          </div>

        </div>


        <div className='grid grid-cols-2 sm:grid-cols-4 gap-8 w-full md:w-1/2'>

          <div>
            <h3 className='text-xs tracking-widest font-bold'>SHOP</h3>

            <ul className='text-xs flex flex-col gap-4 mt-6'>
              <li><a href='#' className='hover:text-white'>All Products</a></li>
              <li><a href='#' className='hover:text-white'>Bestsellers</a></li>
              <li><a href='#' className='hover:text-white'>Serums</a></li>
              <li><a href='#' className='hover:text-white'>Face Wash</a></li>
            </ul>
          </div>


          <div>
            <h3 className='text-xs tracking-widest font-bold'>DISCOVER</h3>

            <ul className='text-xs flex flex-col gap-4 mt-6'>
              <li><a href='#' className='hover:text-white'>Our Story</a></li>
              <li><a href='#' className='hover:text-white'>Ingredients</a></li>
              <li><a href='#' className='hover:text-white'>Our Values</a></li>
              <li><a href='#' className='hover:text-white'>Journal</a></li>
            </ul>
          </div>


          <div>
            <h3 className='text-xs tracking-widest font-bold'>HELP</h3>

            <ul className='text-xs flex flex-col gap-4 mt-6'>
              <li><a href='#' className='hover:text-white'>Contact Us</a></li>
              <li><a href='#' className='hover:text-white'>FAQs</a></li>
              <li><a href='#' className='hover:text-white'>Shipping</a></li>
              <li><a href='#' className='hover:text-white'>Returns</a></li>
            </ul>
          </div>


          <div>
            <h3 className='text-xs tracking-widest font-bold'>FOLLOW</h3>

            <ul className='text-xs flex flex-col gap-4 mt-6'>
              <li><a href='#' className='hover:text-white'>Instagram</a></li>
              <li><a href='#' className='hover:text-white'>Pinterest</a></li>
              <li><a href='#' className='hover:text-white'>Facebook</a></li>
              <li><a href='#' className='hover:text-white'>YouTube</a></li>
            </ul>
          </div>

        </div>

      </div>


      <hr className='border-0 h-[1px] bg-[#F2F1D2]/30 my-10'/>

      <div className='flex flex-col sm:flex-row justify-between gap-4 text-[10px]'>

        <p>© 2026 PRAKRITI. All rights reserved.</p>

        <div className='flex gap-5'>
          <a href='#' className='hover:text-white'>Privacy Policy</a>
          <a href='#' className='hover:text-white'>Terms & Conditions</a>
        </div>

      </div>

    </footer>
  )
}

export default Footer
