import React, { useRef, useState } from 'react'
import './Builds.css'
import { IoMdArrowDropright } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";
import { IoMdContact } from "react-icons/io";

const delay = 5000;

function Builds() {


  const carroselRef = useRef(null);

  const scrollEsq = () => {
    if (carroselRef.current) {
      // Rola 300px para a esquerda
      carroselRef.current.scrollLeft -= 300;
      // o .scrollLeft é uma funcao da API DOM que controla a posicao horizontal
    }
  };
  const scrollDir = () => {
    if (carroselRef.current) {
      // Rola 300px para a direita
      carroselRef.current.scrollLeft += 300;
    }
  };



  return (
    <div className="app_build-Box">
      <div className="arrow left">
        <IoMdArrowDropleft color="#ffff" size={30} onClick={scrollEsq} />
      </div>

      <div className="app_build-Carrosel" ref={carroselRef}>
        <div className="app_build" id='teste1'>
          <div className='app_build-User'>
            <div className='app_build-Foto'>
              <IoMdContact color='#000000' size={27} onClick={() => { }} />
            </div>
            <div className='app_build-Nome texto'>Nome</div>
          </div>
          <div className='app_build-review' id='1teste'>
            <div className='app_build-Titulo texto'>Build pra fortnite</div>
            <div className='app_build-Preco texto'>1.590,99 R$</div>
            <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
          </div>




        </div>
        <div className="app_build" id='teste2'>
          <div className='app_build-User'>
            <div className='app_build-Foto'>
              <IoMdContact color='#000000' size={27} onClick={() => { }} />
            </div>
            <div className='app_build-Nome texto'>Nome</div>
          </div>
          <div className='app_build-review' id='1teste'>
            <div className='app_build-Titulo texto'>Build pra fortnite</div>
            <div className='app_build-Preco texto'>1.590,99 R$</div>
            <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
          </div>
        </div>
        <div className="app_build" id='teste3'>
          <div className='app_build-User'>
            <div className='app_build-Foto'>
              <IoMdContact color='#000000' size={27} onClick={() => { }} />
            </div>
            <div className='app_build-Nome texto'>Nome</div>
          </div>
          <div className='app_build-review' id='teste4'>
            <div className='app_build-Titulo texto'>Build pra fortnite</div>
            <div className='app_build-Preco texto'>1.590,99 R$</div>
            <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
          </div>
        </div>
        <div className="app_build" id='teste5'>
          <div className='app_build-User'>
            <div className='app_build-Foto'>
              <IoMdContact color='#000000' size={27} onClick={() => { }} />
            </div>
            <div className='app_build-Nome texto'>Nome</div>
          </div>
          <div className='app_build-review' id='teste6'>
            <div className='app_build-Titulo texto'>Build pra fortnite</div>
            <div className='app_build-Preco texto'>1.590,99 R$</div>
            <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
          </div>
        </div>
        <div className="app_build-AD texto">
          <text className='texto-title'>Gostou do que está vendo aqui?</text>
          <div className='app_build-ad-data'>
            <img src='{null}' alt='FOTO DE ALGUM PC'></img>
            <text className='preco'>1.599,99R$</text>
          </div>
          < >
            <text className='text'>Esse PC pode ser seu! Só Cliclar no Botão e o resto é história</text>
            <a href='#Builds'>
              <button className='button texto'>VAMOS LÁ!</button></a>
          </>
        </div>
      </div>
      <div className="arrow right">
        <IoMdArrowDropright color="#ffff" size={30} onClick={scrollDir} />
      </div>
    </div>

  )
}

export default Builds