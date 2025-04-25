import React from 'react'
import banner1 from '../assets/banner-img-1.png'
import banner2 from '../assets/banner-img-2.png'
import AnimatedLetter from './AnimatedLetter'

const Banner = () => {
  return (
    <div className='min-w-[1500px] mx-auto border-2 border-white flex justify-center items-center'>
      <div className='w-[917px]'>
        <AnimatedLetter />
        <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        <form>
          <input type="text" /><button>Search Now</button>
        </form>
        <div className='flex flex-col lg:flex-row'>
          <img className='w-[578px] h-[350px] object-contain' src={banner1} />
          <img className='w-[578px] h-[350px] object-contain' src={banner2} />
        </div>
      </div>
    </div>
  )
}

export default Banner
