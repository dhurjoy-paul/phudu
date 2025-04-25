import React from 'react'
import { Link, useRouteError } from 'react-router'
import Navbar from '../components/Navbar'

const ErrorPage = () => {
  const error = useRouteError()
  // console.log(error?.error?.message)
  return (
    <>
      <Navbar />
      <div className='min-h-[85vh] mt-14 py-24 text-center flex flex-col items-center'>
        <h1 className='mb-10 text-7xl font-rampart text-gray-900'>
          {error?.status || 404}
        </h1>
        <p className='font-zilla mb-6 text-2xl font-bold text-gray-900 bg-white md:text-3xl'>
          {error?.error?.message || 'Something Went Wrong!'}
        </p>
        <Link to='/' className="mt-8 relative inline-flex items-center px-10 py-2 overflow-hidden text-lg font-medium text-brand bg-white rounded-full hover:text-white group hover:bg-gray-50">
          <span className="absolute left-0 block w-full h-0 transition-all bg-brand opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
          <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </span>
          <span className="relative">Go Home</span>
        </Link>
      </div>
    </>
  )
}

export default ErrorPage
