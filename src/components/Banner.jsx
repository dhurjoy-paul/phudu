import React from 'react'
import banner1 from '../assets/banner-img-1.png'
import banner2 from '../assets/banner-img-2.png'
import Button from './ui/Button'

const Banner = () => {
  return (
    <div className=' bg_gradient w-[92vw] md:w-[90vw] [1530px]:w-[1500px] h-auto mx-auto border-3 rounded-3xl px-40 py-16 mt-3 border-white flex justify-center items-center'>
      <div>
        <h1 className="w-[1000px] mx-auto text-center leading-[1.3] text-[2rem] md:text-[2.5rem] lg:text-5xl font-extrabold text-mainText">Dependable Care, Backed by Trusted Professionals.</h1>
        <p className='w-[1000px] mx-auto mt-4 mb-6 font-medium text-mainText text-base text-center'>
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
        </p>
        <form className='flex flex-col md:flex-row justify-center items-center mb-8 md:px-24' >
          <input type='text' placeholder='Search Any doctor...'
            className='bg-white border border-gray-300 rounded-full shadow-md w-2/3 h-11 px-4 py-2 mb-3
            focus:outline-none focus:shadow-outline md:mr-2 md:mb-0' />
          <Button className='shadow-2xl' type='submit' level='Search Now' />
        </form>
        <div className='flex flex-col md:flex-row gap-6'>
          <img className='w-[50%] mx-auto md:w-full' src={banner1} />
          <img className='w-[50%] mx-auto md:w-full rounded-2xl' src={banner2} />
        </div>
      </div>
    </div>
  )
}

export default Banner
