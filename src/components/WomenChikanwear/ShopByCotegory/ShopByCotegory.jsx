import React from 'react'
import './ShopByCotegory.css'

const ShopByCotegory = ({fullSize,halfSize,fullsizeclothesName,halfsizeclothName}) => {
  return (
    <div className='shopimgsize'>
        <div className='fullSize'>
            <img src={fullSize} alt="" />
             <ul>
                <li>{fullsizeclothesName}</li>
                <li><i className="fa-solid fa-arrow-up-long"></i></li>
             </ul>
        </div>
        <div className='halfSize'>
            <img src={halfSize} alt="" />
            <ul>
                <li>{halfsizeclothName}</li>
                <li><i className="fa-solid fa-arrow-up-long"></i></li>
            </ul>
        </div>
      
    </div>
  )
}

export default ShopByCotegory
