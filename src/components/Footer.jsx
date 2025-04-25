import React from 'react'
import { Link, NavLink } from 'react-router'
import fbIcon from '../assets/facebook.png'
import gitIcon from '../assets/github.png'
import lnIcon from '../assets/linkedin.png'
import ytIcon from '../assets/youtube.png'

const Footer = () => {
  return (
    <div className='bg-white flex flex-col items-center justify-center pt-28 pb-20'>
      <Link to='/' className="flex items-center gap-2 cursor-pointer group">
        <img className='size-8 md:size-9 lg:size-10 ' src="logo.png" alt="Logo" />
        <span className='text-mainText text-[1.4rem] md:text-[1.625rem] lg:text-3xl font-extrabold group-hover:text-brand group-hover:duration-200 group-hover:ease-in'>Phudu</span>
      </Link>
      <div className='mt-4'>
        <ul className='menu menu-horizontal gap-1 lg:gap-3'>
          <li><NavLink to='/' className={({ isActive }) => `text-[1rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
            Home
          </NavLink></li>
          <li><NavLink to='/bookings' className={({ isActive }) => `text-[1rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
            My-Bookings
          </NavLink></li>
          <li><NavLink to='/blogs' className={({ isActive }) => `text-[1rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
            Blogs
          </NavLink></li>
          <li><NavLink to='/contact' className={({ isActive }) => `text-[1rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
            Contact Us
          </NavLink></li>
        </ul>
      </div>
      <hr className='' />
      <div className='w-110 sm:w-120 md:w-150 lg:w-160 flex justify-center gap-6 border-t-2 pt-8 mt-6 border-bodyText/20'>
        <Link target="_blank" to="https://github.com/dhurjoy-paul"><img className='size-6' src={gitIcon} alt="github logo" /></Link>
        <Link target="_blank" to="https://www.facebook.com/dhurjoy.dev/"><img className='size-6' src={fbIcon} alt="facebook logo" /></Link>
        <Link target="_blank" to="https://www.linkedin.com/"><img className='size-6' src={lnIcon} alt="linkedin logo" /></Link>
        <Link target="_blank" to="https://www.youtube.com/"><img className='size-6' src={ytIcon} alt="youtube logo" /></Link>
      </div>
    </div>
  )
}

export default Footer
