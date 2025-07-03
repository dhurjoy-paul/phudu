import { Outlet } from 'react-router'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Loader from '../components/ui/Loader'
import DelayedSuspense from '../utils/DelayedSuspense'
import RouteChangeLoader from '../utils/RouteChangeLoader'
import ScrollToHashElement from '../utils/ScrollToHashElement'

const MainLayout = () => {
  return (
    <>
      <RouteChangeLoader />
      <ScrollToHashElement />
      <Navbar />
      <DelayedSuspense fallback={<Loader />} delay={1000}>
        <main>
          <Outlet />
        </main>
      </DelayedSuspense>
      <Footer />
    </>
  )
}

export default MainLayout
