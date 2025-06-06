import React, { useRef, useState } from 'react'
import './Builds.css'
import { IoMdAdd, IoMdArrowDropright, IoMdArrowDropleft } from "react-icons/io";
import LinkBtnTertiary from '../../components/links/ButtonLinks/ButtonTertiary';
import ButtonSVG from '../../components/buttons/ButtonSVG';
import BuildCard from '../../components/cards/BuildCard';

function Builds() {

  const carroselRef = useRef(null);

  const scrollEsq = () => {
    if (carroselRef.current) {
      // Rola 300px pra esquerda no carrossel
      carroselRef.current.scrollLeft -= 300;
    }
  };

  const scrollDir = () => {
    if (carroselRef.current) {
      // Rola 300px pra direita no carrossel
      carroselRef.current.scrollLeft += 300;
    }
  };


  return (
    <section className='app_build container'>
      <h2 className='app_build-title'>BUILDS DA COMUNIDADE</h2>
      <div className="app_build-wrapper">
        <div className="arrow left">
          <ButtonSVG onClick={scrollEsq} title={'Scroll para esquerda'} svg={<IoMdArrowDropleft color="#ffff" size={30} />} />
        </div>
        <div className="app_build-carrosel" ref={carroselRef}>
          <BuildCard />
        </div>
        <div className="arrow right">
          <ButtonSVG svg={ <IoMdArrowDropright color="#ffff" size={30} /> } onClick={scrollDir} title='scroll pra direita'  />
        </div>
      </div>

      {/* Botão "ver mais" no final */}
      <LinkBtnTertiary link='C:\Users\Ramos\Documents\Projects\GithubProjects\Sites\site pra eu\ROSESHC\ROSESHC\FrontEnd\src\pages\Builder' text={<> <IoMdAdd /> Ver Mais </>} />
    </section>
  )
}

export default Builds
