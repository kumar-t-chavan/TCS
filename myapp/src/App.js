import React from 'react'
import About from './Compontes/About'
import Navbar from './Compontes/Navbar'
import Contact from './Compontes/Contact';
import Services from './Compontes/Services';
import Blog from './Compontes/Blog';
import Home from './Compontes/Home';

import {Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Navbar/>
      
      
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/blog' element={<Blog/>}/>
      </Routes>
     
    </div>
    
  )
}

export default App