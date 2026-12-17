import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import MobileBar from './components/MobileBar.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Order from './pages/Order.jsx'
import House from './pages/House.jsx'
import Visit from './pages/Visit.jsx'
import NotFound from './pages/NotFound.jsx'
import PreviewWatermark from './components/PreviewWatermark.jsx'

export default function App() {
  const location = useLocation()

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/carta" element={<Menu />} />
          <Route path="/pide" element={<Order />} />
          <Route path="/la-casa" element={<House />} />
          <Route path="/visitanos" element={<Visit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <MobileBar />
      <PreviewWatermark />
    </>
  )
}
