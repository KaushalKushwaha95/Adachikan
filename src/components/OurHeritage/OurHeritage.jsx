import React from 'react'
import './OurHeritage.css'
import assets from '../../assets/assets'

const OurHeritage = () => {
  return (
    <div className='OurHeritage'>
      <img src={assets.OurHeritage_img1} alt="" />
      <div className='heading'>
        <div>
          <p>Our Heritage</p>
          <h1>The Timeless Art of Handcrafted Chikankari</h1>
        </div>
        <div className='thinks'>
            <p>For generations, Chikankari has been celebrated as one of India's most treasured embroidery traditions. At Ada, every piece is thoughtfully handcrafted by skilled artisans, preserving the beauty of Lucknow's heritage while creating timeless designs for the modern woman.</p>
            <div className='img'><img src={assets.OurHeritage_img2} alt="" /></div>
        </div>
      </div>
    </div>
  )
}

export default OurHeritage
