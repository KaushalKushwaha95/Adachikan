import React from 'react'
import './Occasion2.css'
import Occasionbox from './Occasionbox/Occasionbox'
import assets from '../../../assets/assets'

const Occasion2 = () => {
  return (
    <div>
      <div className='Occasion2'>
      <Occasionbox Occasionimg={assets.Occasion2_img1} about={"Resort Evening"}/>
      <Occasionbox Occasionimg={assets.Occasion2_img2} about={"Airport Look"}/>
      <Occasionbox Occasionimg={assets.Occasion2_img3} about={"Road Trip"}/>
      </div>
      <div className='Occasion1'>
      <Occasionbox Occasionimg={assets.Occasion2_img4} about={"City Stroll"}/>
      <Occasionbox Occasionimg={assets.Occasion2_img5} about={"Beach Escape"}/>
      <Occasionbox Occasionimg={assets.Occasion2_img6} about={"Workcation"}/>
      </div>
    </div>
  )
}

export default Occasion2
