import React from 'react'
import './NewArrivals.css'
import assets from '../../../assets/assets'

const NewArrivals = ({img,price,content}) => {
  return (
    <div className='NewArrivals'>
        <img src={img} alt="" />
        <button>NEW ARRIVAL</button>
        <p>{content}</p>
        <span>Rs. {price}</span>

    </div>
     

  )
}

export default NewArrivals
