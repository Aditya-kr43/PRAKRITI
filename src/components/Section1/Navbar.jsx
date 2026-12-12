import React from 'react'
import { Search, User, Heart, ShoppingBag} from 'lucide-react'
const Navbar = () => {
  return (
    <div className='w-full min-h-15 flex items-center justify-between px-4 md:px-6 py-4 bg-[#f0e7d5]'>
      <h3 className='text-xl md:text-3xl tracking-widest text-[#3D4A3A] ml-3 playfair'>PRAKRITI</h3>
      <div className='hidden lg:flex gap-5 xl:gap-9 xl:text-sm text-sm font-semibold tracking-widest text-[#3D4A3A] lora'>
        <a className='hover:scale-105 transition' href='#home'>Home</a>
        <a className='hover:scale-105 transition' href='#shop'>Shop</a>
        <a className='hover:scale-105 transition' href='#bestsellers'>Bestsellers</a>
        <a className='hover:scale-105 transition' href='#ingrients'>Ingrients</a>
        <a className='hover:scale-105 transition' href='#story'>Our Story</a>
         <a className='hover:scale-105 transition' href='#journal'>Journal</a>
      </div>
        <div className='flex items-center gap-3 md:gap-4'>
            <button className='cursor-pointer hover:scale-105 transition'><Search size={20} color="#111" /></button>
            <button className='cursor-pointer hover:scale-105 transition hidden sm:block'><User size={20} color="#111" /></button>
            <button className='cursor-pointer hover:scale-105 transition hidden sm:block'><Heart size={20} color="#111" /></button>
            <button className='cursor-pointer hover:scale-105 transition'><ShoppingBag size={20} color="#111" /></button>
            {/* <button className='lg:hidden hover:scale-105 transition'><Menu size={24}/></button> */}
        </div>

    </div>
  )
}

export default Navbar
