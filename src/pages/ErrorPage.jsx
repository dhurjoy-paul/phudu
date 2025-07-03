import { Link, useRouteError } from 'react-router';
import Navbar from '../components/Navbar';

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <>
      <Navbar />
      <section className="min-h-[92vh] px-6 flex items-center justify-center text-center bg-mainBG">
        <div className="max-w-xl w-full">
          <h1 className="text-7xl font-extrabold font-rampart text-mainText mb-4">
            {error?.status || 404}
          </h1>

          <p className="text-2xl md:text-3xl font-zilla font-bold text-mainText mb-4">
            {error?.error?.message || 'Oops! Something Went Wrong.'}
          </p>

          <p className="text-mainText/60 mb-8 text-base md:text-lg">
            The page you’re looking for doesn’t exist or has been moved.
          </p>

          <Link to="/" className="mt-4 relative inline-flex items-center px-10 py-3 overflow-hidden text-lg font-medium text-brand bg-white rounded-full hover:text-white group hover:bg-gray-50">
            <span className="absolute left-0 block w-full h-0 transition-all bg-brand opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
            <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                ></path>
              </svg>
            </span>
            <span className="relative">Go Home</span>
          </Link>

        </div>
      </section>
    </>
  );
};

export default ErrorPage;
