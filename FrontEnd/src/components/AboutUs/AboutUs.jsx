import React from 'react'
import './AboutUs.css'
import imageRHC from '../../assets/RosesHC_White.png'


function AboutUs() {
  return (
    <section className='app_aboutUs'>
      <div className='app_aboutUs-wrapper'>
        <h1 className='app_aboutUs-title' texto-title_small></h1>
        <p className='app_aboutUs-text texto_small'></p>
      </div>
      <div className='app_aboutUs-image'>
        <img src={imageRHC} alt='RHC( Roses Hardware Club ) Art'></img>
      </div>

    </section>
  )
}

export default AboutUs