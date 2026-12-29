import React from 'react'
import './Videos.css'
import assets from '../../../assets/assets'
import demovideo from '../../../assets/video1.mp4'

const Videos = ({video}) => {
  return (
    <div className='Videos'>
           <video src={video} controls/>
        <div>
        </div>
      
    </div>
  )
}

export default Videos
