import React from 'react'
import './ShopByOccasion.css'
import assets from '../../assets/assets'
import Occasion2 from './Occasion2/Occasion2'

const ShopByOccasion = () => {
  return (
    <div className='ShopByOccasion'>
        <p>DISCOVER</p>
        <h1>Shop By Occasion</h1>
        <div className='occasion'>
            <img src={assets.Occasion_img1} alt="" />
            <div className='ShopByOccasion2'>
                <Occasion2/>
            </div>
        </div>
      
    </div>
  )
}

export default ShopByOccasion
