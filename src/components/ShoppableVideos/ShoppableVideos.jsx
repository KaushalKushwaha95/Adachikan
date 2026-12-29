import React from 'react'
import './ShoppableVideos.css'
import Videos from './Videos/Videos'
import assets from '../../assets/assets'

const ShoppableVideos = () => {
  return (
    <div className='ShoppableVideos'>
        <p>SEEN & STYLED</p>
        <h1>Shoppable Videos</h1>
        <div className='videoflex'>
          <Videos video={assets.video1}/>
          <Videos video={assets.video2}/>
          <Videos video={assets.video3}/>
          <Videos video={assets.video4}/>
        </div>
    </div>
  )
}

export default ShoppableVideos
