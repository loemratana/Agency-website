import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/Home'
import Service from './component/Service'
import About from './component/About'
import Blog from './component/Blog'
import Newslatter  from './component/Newslatter'
import Footer from './component/footer'
function App() {
  
  return (
    <>
    <Navbar />
    <Home />
    <Service />
    <About />
    <Blog />  
    <Newslatter/>
    <Footer />
    </>
  )
}

export default App
