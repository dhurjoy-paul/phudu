import { createBrowserRouter } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import Blogs from '../pages/Blogs'
import Bookings from '../pages/Bookings'
import DoctorDetails from '../pages/DoctorDetails'
import ErrorPage from '../pages/ErrorPage'
import Home from '../pages/Home'

const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        path: '/',
        Component: Home,
        hydrateFallbackElement: <p>Loading, please wait....</p>
      },
      {
        path: '/bookings',
        Component: Bookings,
      },
      {
        path: '/blogs',
        Component: Blogs,
      },
      {
        path: '/doctor/:reg_no',
        Component: DoctorDetails,
      }
    ],
  },
  {
    path: '/*',
    Component: ErrorPage
  }
])

export default router
