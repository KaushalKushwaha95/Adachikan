import React from 'react'
import './Occasionbox.css'
import assets from '../../../../assets/assets'

const Occasionbox = ({Occasionimg,about}) => {
  return (
    <div className='Occasionbox'>
        <img src={Occasionimg} alt="" />
        <ul>
            <li>{about}</li>
            <li><i className="fa-solid fa-arrow-up-long"></i></li>
        </ul>
      
    </div>
  )
}

export default Occasionbox
