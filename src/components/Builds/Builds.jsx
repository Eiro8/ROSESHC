import React, { useRef, useState } from 'react'
import './Builds.css'
import { IoMdArrowDropright } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";
import { IoMdContact } from "react-icons/io";
import { IoMdAddCircleOutline } from "react-icons/io";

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
    <div className='app_build-Box'>
      <p className='app_build-Box_Titulo texto'>BUILDS DA COMUNIDADE</p>
      <div className="app_build-Carrosel_Box">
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
              <div className='app_build-titulo texto'>Build pra fortnite</div>
              <div className='app_build-img'><img src='{}' alt='imagem da build' /></div>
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
              <div className='app_build-titulo texto'>Build pra fortnite</div>
              <div className='app_build-img'><img src='{}' alt='imagem da build' /></div>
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
            <div className='app_build-review' id='1teste'>
              <div className='app_build-titulo texto'>Build pra fortnite</div>
              <div className='app_build-img'><img src='{}' alt='imagem da build' /></div>
              <div className='app_build-Preco texto'>1.590,99 R$</div>
              <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
            </div>




          </div>
          <div className="app_build" id='teste4'>
            <div className='app_build-User'>
              <div className='app_build-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build-Nome texto'>Nome</div>
            </div>
            <div className='app_build-review' id='1teste'>
              <div className='app_build-titulo texto'>Build pra fortnite</div>
              <div className='app_build-img'><img src='{}' alt='imagem da build' /></div>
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
            <div className='app_build-review' id='1teste'>
              <div className='app_build-titulo texto'>Build pra fortnite</div>
              <div className='app_build-img'><img src='{}' alt='imagem da build' /></div>
              <div className='app_build-Preco texto'>1.590,99 R$</div>
              <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
            </div>




          </div>
        </div>
        <div className="arrow right">
          <IoMdArrowDropright color="#ffff" size={30} onClick={scrollDir} />
        </div>
      </div>
      <div className='app_build-link_box'>
        <button className='button texto'>Ver Mais</button>

      </div>
    </div>


  )
}

export default Builds