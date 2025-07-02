import { Outlet } from 'react-router'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ScrollToHashElement from '../utils/ScrollToHashElement'

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <ScrollToHashElement />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default MainLayout
