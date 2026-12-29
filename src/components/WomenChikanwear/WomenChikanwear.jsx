import React, { useState } from 'react'
import '../WomenChikanwear/WomenChikanwear.css'
import assets from '../../assets/assets'
import ShopByCotegory from './ShopByCotegory/ShopByCotegory'

const WomenChikanwear = () => {
  return (
    <div>
      <div className='Women-section'>
        <p>DISCOVER</p>
        <h1>Shop by Category</h1>
      </div>
      <div className='ShopByCotegory'>
      <ShopByCotegory fullSize={assets.category_kurta} halfSize={assets.category_sarees} fullsizeclothesName={"Kurta"} halfsizeclothName={"Sarees"} />
      <ShopByCotegory fullSize={assets.category_lehenga} halfSize={assets.category_dupatta}
      fullsizeclothesName={"Lehenga"} halfsizeclothName={"Dupatta"}/>
      <ShopByCotegory fullSize={assets.category_kurta_set} halfSize={assets.category_kurti}
      fullsizeclothesName={"Kurta Set"} halfsizeclothName={"Kurti"}/>
      <ShopByCotegory fullSize={assets.category_bottoms} halfSize={assets.category_anarkali}
      fullsizeclothesName={"Bottoms"} halfsizeclothName={"Anarkali"}/>
      </div>
    </div>
  )
}

export default WomenChikanwear
