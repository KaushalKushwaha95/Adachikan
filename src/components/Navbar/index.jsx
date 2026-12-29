import React from 'react'
import './style.css'
import assets from '../../assets/assets.js'

const Navbar = () => {
  return (
    <nav>
        <div className='container'>
            <div className='logoAndItems'>
            <img src={assets.logo} alt="" className='logo' />
            <ul>
                <li>Women Chikan wear <i className="fa-solid fa-angle-down"></i></li>
                <li>Men Chikan Wear <i className="fa-solid fa-angle-down"></i></li>
                <li>Home Decor <i className="fa-solid fa-angle-down"></i></li>
                <li>Premium <i className="fa-solid fa-angle-down"></i></li>
                <li>New Arrivals <i className="fa-solid fa-angle-down"></i></li>
                <li>ChikanKari Rakhi <i className="fa-solid fa-angle-down"></i></li>
            </ul>
            </div>
        <div className='searchProfileLocation'>
            <ul>
                <li><i className="fa-solid fa-magnifying-glass"></i></li>
                <li><i className="fa-solid fa-user"></i></li>
                <li><i className="fa-regular fa-heart"></i></li>
                <li><img src={assets.flag} alt="" /><span>INR<i className="fa-solid fa-angle-down"></i></span></li>
                <li><i className="fa-solid fa-cart-shopping"></i></li>
                
            </ul>
        </div>
        </div>
    </nav>
  )
}

export default Navbar
