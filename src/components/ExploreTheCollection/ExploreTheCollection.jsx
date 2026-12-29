import React from 'react'
import './ExploreTheCollection.css'
import NewArrivals from './NewArrivals/NewArrivals'
import assets from '../../assets/assets'

const ExploreTheCollection = () => {
  return (
    <div className='ExploreTheCollection'>
        <p>ExploreTheCollection</p>
        <h1>Explore the Collections</h1>
        <div className='button'><button>New Arrivals</button><button>Best Sellers</button></div>
        <div className='NewArrivalsbox'>
        <NewArrivals img={assets.Arrival_img1} content={"Ada Hand Embroidered Yellow Cotton Lucknowi ChikanKari Short Kurti A9911594"} price={"12,90.00"}/>
        <NewArrivals img={assets.Arrival_img2} content={"Ada Hand Embroidered Yellow Cotton Lucknowi ChikanKari Short Kurti A9911594"} price={"12,90.00"}/>
        <NewArrivals img={assets.Arrival_img3} content={"Ada Hand Embroidered Yellow Cotton Lucknowi ChikanKari Short Kurti A9911594"} price={"12,90.00"}/>
        <NewArrivals img={assets.Arrival_img4} content={"Ada Hand Embroidered Yellow Cotton Lucknowi ChikanKari Short Kurti A9911594"} price={"13,40.00"}/>
        
        </div>
      
    </div>
  )
}

export default ExploreTheCollection
