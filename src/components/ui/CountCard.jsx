import React from 'react'
import CountUp from 'react-countup'

const CountCard = ({ end, img, text }) => {
  return (
    <div className='bg-white p-10 md:p-4 xl:p-8 rounded-2xl'>
      <img className='size-12 mb-4' src={img} />
      <div className='sm:w-[147px] lg:w-[176px] xl:w-[220px]'>
        <CountUp start={0} end={end} delay={0} suffix=" +">
          {({ countUpRef }) => (<div><span className='text-[2.2rem] sm:text-[2.5rem] lg:text-[3rem] xl:text-6xl font-extrabold' ref={countUpRef} /></div>)}
        </CountUp>
      </div>
      <p className='mt-3 text-xl font-semibold text-mainText/60'>{text}</p>
    </div>
  )
}

export default CountCard
