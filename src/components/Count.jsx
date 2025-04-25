import React from 'react';
import doctorImg from '../assets/success-doctor.png';
import patientsImg from '../assets/success-patients.png';
import reviewImg from '../assets/success-review.png';
import staffsImg from '../assets/success-staffs.png';
import CountCard from './ui/CountCard';

const Count = () => {
  return (
    <div className=''>
      <div className='xl:w-[1280px] mx-auto flex flex-col items-center py-20'>
        <h2 className='text-center text-[1.7rem] md:text-[2.1rem] xl:text-[2.5rem] font-extrabold text-mainText'>We Provide Best Medical Services</h2>
        <p className='text-base text-center font-normal text-mainText mt-4 mb-8 mx-6'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-3 lg:gap-6'>
          <CountCard img={doctorImg} end={199} text='Total Doctor'/>
          <CountCard img={reviewImg} end={467} text='Total Reviews'/>
          <CountCard img={patientsImg} end={1900} text='Patients'/>
          <CountCard img={staffsImg} end={300} text='Total Staffs'/>
        </div>
      </div>
    </div>
  )
}

export default Count
