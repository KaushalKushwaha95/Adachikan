import React from 'react'
import '../Hero/Hero.css'
import assets from '../../assets/assets'

const Hero = () => {
  return (
    <div>
      <div className='heroimg'>
       <img src={assets.hero} alt="" />
       </div>
       <div className='hero-content '>
       <p>The Art of</p>
       <div>Royal Dressing</div>
       <p>Begins Here</p>
       <ul>
        <li>Handcrafted Chikankari</li>
        <li><i className="fa-solid fa-circle"></i></li>
        <li>Festive Couture</li>
        <li><i className="fa-solid fa-circle"></i></li>
        <li>Timeless Elegance</li>
       </ul>
       <button>EXPROLE COLLECTION<i className="fa-solid fa-arrow-right-long"></i></button>
       </div>

    </div>
  )
}

export default Hero
