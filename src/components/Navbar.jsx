import { div } from 'framer-motion/client'
import React from 'react'
import { Link, NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className='bg-transparent'>
      <div className="flex w-full items-center p-2 max-w-7xl mx-auto">
        <div className="navbar-start">
          <Link to='/' className="flex items-center gap-2 cursor-pointer group">
            <img className='size-8 md:size-9 lg:size-10 ' src="logo.png" alt="Logo" />
            <span className='text-mainText text-[1.4rem] md:text-[1.625rem] lg:text-3xl font-extrabold group-hover:text-brand group-hover:duration-200 group-hover:ease-in'>Phudu</span>
          </Link>
        </div>
        <div className='navbar-center hidden md:flex'>
          <ul className='menu menu-horizontal md:gap-2 lg:gap-5'>
            <li><NavLink to='/' className={({ isActive }) => `text-[1.125rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
              Home
            </NavLink></li>
            <li><NavLink to='/bookings' className={({ isActive }) => `text-[1.125rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
              My-Bookings
            </NavLink></li>
            <li><NavLink to='/blogs' className={({ isActive }) => `text-[1.125rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
              Blogs
            </NavLink></li>
            <li><NavLink to='/contact' className={({ isActive }) => `text-[1.125rem] font-medium text-bodyText/70 ${isActive ? 'text-brand border-b-2' : ''}`}>
              Contact Us
            </NavLink></li>
          </ul>
        </div>
        <div className="navbar-end gap-4">
          <a className="cursor-pointer relative items-center justify-start px-6 py-2 overflow-hidden font-medium transition-all bg-blue-600 border border-brand rounded-full hover:bg-white group">
            <span className="absolute inset-0 border-0 group-hover:border-[25px] ease-linear duration-100 transition-all border-white rounded-full"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-blue-600">Emergency</span>
          </a>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="cursor-pointer md:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="size-7 mr-2 hover:text-brand hover:duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm gap-2 dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li><NavLink to='/' className={({ isActive }) => `text-[1.125rem] font-medium ${isActive ? 'text-brand' : ''}`}>
                Home
              </NavLink></li>
              <li><NavLink to='/bookings' className={({ isActive }) => `text-[1.125rem] font-medium ${isActive ? 'text-brand' : ''}`}>
                My-Bookings
              </NavLink></li>
              <li><NavLink to='/blogs' className={({ isActive }) => `text-[1.125rem] font-medium ${isActive ? 'text-brand' : ''}`}>
                Blogs
              </NavLink></li>
              <li><NavLink to='/contact' className={({ isActive }) => `text-[1.125rem] font-medium ${isActive ? 'text-brand' : ''}`}>
                Contact Us
              </NavLink></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
