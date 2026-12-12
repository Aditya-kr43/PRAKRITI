import React from 'react'
import hero from '../../assets/hero.png'
import HeroText from './HeroText'
const Hero = () => {
  return (
    <div className='w-full min-h-[85vh] md:min-h-[89vh] bg-cover bg-center bg-no-repeat lora' 
            style={{backgroundImage: `linear-gradient(to right, rgba(75,100,35,0.3), transparent 100%, rgba(75,100,35,0.1)), 
            url(${hero})`}}>
      

      <HeroText/>
    </div>
  )
}

export default Hero
