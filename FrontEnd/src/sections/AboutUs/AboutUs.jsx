import React from 'react'
import './AboutUs.css'
import imageRHC from '../../assets/RosesHC_White.png'
import LinkBtnTertiary from '../../components/links/ButtonLinks/ButtonTertiary'
import ImageLink from '../../components/imageLink'


function AboutUs() {

  return (
    <section className='app_aboutUs container'>
      <div className='app_aboutUs-wrapper'>
        <div className='app_aboutUs-slogan'>
          <h1 className='app_aboutUs-title'>
            Potência sob medida.
          </h1>
          <p className='app_aboutUs-text'>
            Fundada com a ideia de facilitar sua escolha, a <span className='app_aboutUs-highlight'>RHC</span> compara, você <span className='app_aboutUs-highlight'>decide</span>. Ajudamos você a montar o <span className='app_aboutUs-highlight'>PC ideal</span> com base em reviews, desempenho e preço.
          </p>
        </div>
        <img src={imageRHC}  alt={'ops.. não foi possivel exibir a imagem'} className='app_aboutUs-img' />
      </div>
      <div className='vermais'>
        <LinkBtnTertiary link='#AboutUs' text='Saiba Mais Sobre Nós!' />
      </div>
    </section>
  )
}

export default AboutUs