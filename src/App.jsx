import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Breakdown from './components/Breakdown'
import Newsletter from './components/Newsletter'
import Cards from './components/Cards'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Breakdown/>
      <Newsletter/>
      <Cards/>
      <Footer/>
    </div>
  )
}

export default App