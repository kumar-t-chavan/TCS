import React from 'react'
import './index.css'
import {Link} from "react-router-dom"
const Navbar = () => {
  
  return (
    <>
      
      <div className="navbar">
       <div>
         <ul>
            <li><Link to="/home" style={{color:"white"}} >Home</Link></li>
            <li><Link to="/about" style={{color:"white"}} >About</Link></li>
            <li><Link to="/contact" style={{color:"white"}}>Contact</Link></li>
            <li><Link to="/services" style={{color:"white"}}>Services</Link></li>
            <li><Link to='/blog' style={{color:"white"}}>Blog</Link></li>
        </ul>
       </div>

        <div className='imgtag'>
          <img src="https://play-lh.googleusercontent.com/sLQwruh1IdRpRVqWyCqMnivD6qT_2DjAiVO7auUP-uKATITLxiaUf310MORi3wTB8qY" alt="" />
        </div>
      </div>


    </>
  )
}

export default Navbar
