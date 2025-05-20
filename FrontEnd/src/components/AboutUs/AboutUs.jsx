import React from 'react'
import './AboutUs.css'
import imageRHC from '../../assets/RosesHC_White.png'


function AboutUs() {
  return (
    <section className='app_aboutUs'>
      <div className='app_aboutUs-text'>
        <p className='app_aboutUs-text_wrapper'>
          <h1 className='app_aboutUs-text_title'>
            <span className='app_aboutUs-highlight'>Potência</span> sob medida
          </h1>
          Fundada com a ideia de facilitar sua escolha, a <span className='app_aboutUs-highlight'>RHC</span> <span className='app_aboutUs-highlight'>compara</span>, você <span className='app_aboutUs-highlight'>decide</span>. Ajudamos você a montar o <span className='app_aboutUs-highlight'>PC ideal</span> com base em reviews, desempenho e preço.
        </p>




      </div>
      <div className='app_aboutUs-img'>
        <a href='#AboutUs'><img src={imageRHC} alt='logo da Roses Hardware Club' /></a>
      </div>
    </section>
  )
}

export default AboutUs