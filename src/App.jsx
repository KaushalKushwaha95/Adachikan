import React from 'react'
import './index.css'
import assets from './assets/assets.js'
import Navbar from './components/Navbar/index.jsx'
import Hero from './components/Hero/Hero.jsx'
import WomenChikanwear from './components/WomenChikanwear/WomenChikanwear.jsx'
import OurHeritage from './components/OurHeritage/OurHeritage.jsx'
import ExploreTheCollection from './components/ExploreTheCollection/ExploreTheCollection.jsx'
import Theheartofindia from './components/Theheartofindia/Theheartofindia.jsx'
import ShopByOccasion from './components/ShopByOccasion/ShopByOccasion.jsx'
import ShoppableVideos from './components/ShoppableVideos/ShoppableVideos.jsx'

const App = () => {
  return (
    <div>
    <Navbar/>
    <Hero/>
    <WomenChikanwear/>
    <OurHeritage/>
    <ExploreTheCollection/>
    <Theheartofindia/>
    <ShopByOccasion/>
    <ShoppableVideos/>
    </div>
  )
}

export default App
