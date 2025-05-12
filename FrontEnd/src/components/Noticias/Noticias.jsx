import React from 'react'
import './Noticias.css'
import imagemTeste from '../../assets/nvidia.jpg'

function Noticias() {
  return (
    <div className='app_noticias_wrapper'>
      <div className='app_noticias_wrapper-title'>
        <p className='texto-title'>NOTICIAS</p>
      </div>
      <div className='app_noticias-grid'>
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>NVidia em ultimo lugar!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>Quais são as melhores placas de vídeo em questão de performance X preço?</p>
            </div>
          </div>
        </div>
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>NVidia em ultimo lugar!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>Quais são as melhores placas de vídeo em questão de performance X preço?</p>
            </div>
          </div>
        </div>
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>NVidia em ultimo lugar!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>Quais são as melhores placas de vídeo em questão de performance X preço?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Noticias