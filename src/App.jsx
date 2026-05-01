import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedComp from './components/TrustedComp'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import Contacts from './components/Contacts'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {

  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');

  return (
    <div className="dark:bg-black relative">
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedComp />
      <Services />
      <OurWork />
      <Teams />
      <Contacts />
      <Footer theme={theme} />
    </div>
  )
}

export default App
