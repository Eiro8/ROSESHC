import React from 'react'
import './Noticias.css'
import { IoMdAdd } from "react-icons/io";
import imagemTeste from '../../assets/nvidia.jpg'
import imagemTeste2 from '../../assets/intel.png'
import imagemTeste3 from '../../assets/amd.jpg'
import fakeAnuncio from '../../assets/anuncio_teste.jpeg'
function Noticias() {
  return (
    <div className='app_noticias_wrapper'>
      <div className='app_noticias_wrapper-title'>
        <p className='section-title'>NOTICIAS</p>
      </div>
      <div className='app_noticias-grid'>
        <a href='noticialink' type='link' target='blank' >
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
        </a>
        <a href='noticialink' type='link' target='blank' >
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste2} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>INTEL LANCOU A MELHOR DO ANO!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>INTEL LUCRA 20 BILHOES EM 1 DIA DEPOIS DE LANCAR GPU QUE EQUIVALE A 5090 POR 2 REAIS</p>
            </div>
          </div>
        </div>
        </a>
        <a href='noticialink' type='link' target='blank' >
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste3} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>AMD ESTA MALUCA!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>PLACAS POR MENOS DE 4 REAIS NESSA PROMOCAO DA AMD DEPOIS DA TROCA DE CEO</p>
            </div>
          </div>
        </div>
        </a>
        <a href='anunciolink' type='link'>
        <div className='anuncio'>
          <img src={fakeAnuncio} alt='anuncio'></img>
        </div>
        </a>
        <a href='noticialink' type='link' target='blank' >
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
        </a>
        <a href='anunciolink' type='link'>
        <div className='anuncio'>
          <img src={fakeAnuncio} alt='anuncio'></img>
        </div>
        </a>
        <a href='noticialink' type='link' target='blank' >
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste2} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>INTEL LANCOU A MELHOR DO ANO!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>INTEL LUCRA 20 BILHOES EM 1 DIA DEPOIS DE LANCAR GPU QUE EQUIVALE A 5090 POR 2 REAIS</p>
            </div>
          </div>
        </div>
        </a>
        <a href='noticialink' type='link' target='blank' >
        <div className='app_noticias'>
          <div className='app_noticias-img'>
            <img src={imagemTeste3} alt='Imagem Noticia' className='imagemNoticia'></img>
          </div>
          <div className='app_noticias-content'>
            <div className='app_noticias-info texto_small'>
              <div className='app_noticias-type'>
                <p className='tagNoticia'>Mercado</p></div>
              <div className='app_noticias-hat'>
                <p className='hatNoticia'>AMD ESTA MALUCA!</p>
              </div>
            </div>
            <div className='app_noticia-content-title texto-title_small'>
              <p className='titulo'>PLACAS POR MENOS DE 4 REAIS NESSA PROMOCAO DA AMD DEPOIS DA TROCA DE CEO</p>
            </div>
          </div>
        </div>
        </a>
      </div>
      {/* Botão "ver mais" no final */}
                  <div className='app_boticias-link_box'>
                    <a href='Noticias' target='blank'>
                    <div className='vermais'>
                      <IoMdAdd/>
                    <p>Ver mais</p>
                    </div>
                    </a>
                  </div>
    </div>
  )
}

export default Noticias