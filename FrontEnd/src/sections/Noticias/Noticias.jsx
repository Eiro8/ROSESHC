import React from 'react'
import './Noticias.css'
import { IoMdAdd } from "react-icons/io";
import imagemTeste from '../../assets/nvidia.jpg'
import imagemTeste2 from '../../assets/intel.png'
import imagemTeste3 from '../../assets/amd.jpg'
import fakeAnuncio from '../../assets/anuncio_teste.jpeg'
import LinkBtnTertiary from '../../components/links/ButtonLinks/ButtonTertiary';
import NoticiaCard from '../../components/cards/NoticiaCard/index';
import Anuncio from '../../components/anuncio/index';

function Noticias() {


  return (
    <section className='app_noticias container'>
      <h2 className='section-title'>NOTICIAS</h2>
      <div className='app_noticias_wrap'>
        <NoticiaCard noticiaImg={imagemTeste} noticiaLink={'#Link'} noticiaTitle={'Nvidia'} noticiaFlair={'MERCADO'} noticiaFlairLink={'#link'} noticiaText={'nvidia ficou um lixo e faliu KKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK'} />
        <NoticiaCard noticiaImg={imagemTeste} noticiaLink={'#Link'} noticiaTitle={'Nvidia'} noticiaFlair={'MERCADO'} noticiaFlairLink={'#link'} noticiaText={'nvidia ficou um lixo e faliu KKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK'} />
        <NoticiaCard noticiaImg={imagemTeste} noticiaLink={'#Link'} noticiaTitle={'Nvidia'} noticiaFlair={'MERCADO'} noticiaFlairLink={'#link'} noticiaText={'nvidia ficou um lixo e faliu KKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK'} />
        <NoticiaCard noticiaImg={imagemTeste} noticiaLink={'#Link'} noticiaTitle={'Nvidia'} noticiaFlair={'MERCADO'} noticiaFlairLink={'#link'} noticiaText={'nvidia ficou um lixo e faliu KKKKKKKKKKKKKKKkkkkkkkkkkKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK'} />
      </div>
      {/* Botão "ver mais" no final */}
      <LinkBtnTertiary link='#Builds' text={<> <IoMdAdd /> Ver Mais </>} />
    </section>
  )
}

export default Noticias