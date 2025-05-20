import React, { useRef, useState } from 'react'
import './Builds.css'
import { IoMdArrowDropright, IoMdArrowDropleft, IoMdContact } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";
import imagemTeste from '../../assets/anuncio_teste.jpeg'; // quando for adicionar imagens, substituir essa imagem test nas builds
import userBuild from '../../assets/rhc_fullLogo_black.png'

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
    <section className='app_build'>
      <p className='app_build_builds-Box_Titulo section-title'>BUILDS DA COMUNIDADE</p>
      <div className="app_build_builds-Carrosel_Box container">
        <div className="arrow left">
          <IoMdArrowDropleft color="#ffff" size={30} onClick={scrollEsq} />
        </div>
        <div className="app_build_builds-Carrosel" ref={carroselRef}>
          
          {/* Aqui começam as builds uma por uma */}
          <div className="app_build_builds" id='teste1'>
            <div className='app_build_builds-img'>
              <img src={userBuild} alt='Não Conseguimos Carregar a Imagem :(' />
            </div>
            <div className='app_build_builds-User'>
              <div className='app_build_builds-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build_builds-Nome texto'>Nome</div>
            </div>
            <div className='app_build_builds-info_wrapper'>
              <div className='app_build_builds-titulo texto'>Build pra fortnite</div>
              <div className='app_build_builds-data texto'>Criado em: 01/05/2025</div>
            </div>
            <div className='app_build_builds-Descricao texto-desc'>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor...
            </div>
            <div className='app_build_builds-Preco texto'>1.590,99 R$</div>
            <div className='app_build_builds-interact'>
              <button className='app_build_builds-Button button texto'>VER BUILD</button>
            </div>
          </div>

          <div className="app_build_builds" id='teste2'>
            <div className='app_build_builds-img'>
              <img src={userBuild} alt='Não Conseguimos Carregar a Imagem :(' />
            </div>
            <div className='app_build_builds-User'>
              <div className='app_build_builds-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build_builds-Nome texto'>Nome</div>
            </div>
            <div className='app_build_builds-info_wrapper'>
              <div className='app_build_builds-titulo texto'>Build pra fortnite</div>
              <div className='app_build_builds-data texto'>Criado em: 01/05/2025</div>
            </div>
            <div className='app_build_builds-Descricao texto-desc'>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor...
            </div>
            <div className='app_build_builds-Preco texto'>1.590,99 R$</div>
            <div className='app_build_builds-interact'>
              <button className='app_build_builds-Button button texto'>VER BUILD</button>
            </div>
          </div>

          {/* Configurar para aparecer um anuncio cada 3/4 builds */}
          <div className='anuncio'>
            <img src={imagemTeste} alt="Anuncio" className='anuncio_img' />
          </div>

          {/* repetição do anuncio teste 1 e 2 e o anuncio, apenas para visualização ignorar */}
          <div className="app_build_builds" id='teste2'>
            <div className='app_build_builds-img'>
              <img src={userBuild} alt='Não Conseguimos Carregar a Imagem :(' />
            </div>
            <div className='app_build_builds-User'>
              <div className='app_build_builds-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build_builds-Nome texto'>Nome</div>
            </div>
            <div className='app_build_builds-info_wrapper'>
              <div className='app_build_builds-titulo texto'>Build pra fortnite</div>
              <div className='app_build_builds-data texto'>Criado em: 01/05/2025</div>
            </div>
            <div className='app_build_builds-Descricao texto-desc'>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor...
            </div>
            <div className='app_build_builds-Preco texto'>1.590,99 R$</div>
            <div className='app_build_builds-interact'>
              <button className='app_build_builds-Button button texto'>VER BUILD</button>
            </div>
          </div>
          <div className="app_build_builds" id='teste2'>
            <div className='app_build_builds-img'>
              <img src={userBuild} alt='Não Conseguimos Carregar a Imagem :(' />
            </div>
            <div className='app_build_builds-User'>
              <div className='app_build_builds-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build_builds-Nome texto'>Nome</div>
            </div>
            <div className='app_build_builds-info_wrapper'>
              <div className='app_build_builds-titulo texto'>Build pra fortnite</div>
              <div className='app_build_builds-data texto'>Criado em: 01/05/2025</div>
            </div>
            <div className='app_build_builds-Descricao texto-desc'>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor...
            </div>
            <div className='app_build_builds-Preco texto'>1.590,99 R$</div>
            <div className='app_build_builds-interact'>
              <button className='app_build_builds-Button button texto'>VER BUILD</button>
            </div>
          </div>
          <div className='anuncio'>
            <img src={imagemTeste} alt="Anuncio" className='anuncio_img' />
          </div>
          <div className="app_build_builds" id='teste2'>
            <div className='app_build_builds-img'>
              <img src={userBuild} alt='Não Conseguimos Carregar a Imagem :(' />
            </div>
            <div className='app_build_builds-User'>
              <div className='app_build_builds-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build_builds-Nome texto'>Nome</div>
            </div>
            <div className='app_build_builds-info_wrapper'>
              <div className='app_build_builds-titulo texto'>Build pra fortnite</div>
              <div className='app_build_builds-data texto'>Criado em: 01/05/2025</div>
            </div>
            <div className='app_build_builds-Descricao texto-desc'>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor...
            </div>
            <div className='app_build_builds-Preco texto'>1.590,99 R$</div>
            <div className='app_build_builds-interact'>
              <button className='app_build_builds-Button button texto'>VER BUILD</button>
            </div>
          </div>
          <div className="app_build_builds" id='teste2'>
            <div className='app_build_builds-img'>
              <img src={userBuild} alt='Não Conseguimos Carregar a Imagem :(' />
            </div>
            <div className='app_build_builds-User'>
              <div className='app_build_builds-Foto'>
                <IoMdContact color='#000000' size={27} onClick={() => { }} />
              </div>
              <div className='app_build_builds-Nome texto'>Nome</div>
            </div>
            <div className='app_build_builds-info_wrapper'>
              <div className='app_build_builds-titulo texto'>Build pra fortnite</div>
              <div className='app_build_builds-data texto'>Criado em: 01/05/2025</div>
            </div>
            <div className='app_build_builds-Descricao texto-desc'>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor...
            </div>
            <div className='app_build_builds-Preco texto'>1.590,99 R$</div>
            <div className='app_build_builds-interact'>
              <button className='app_build_builds-Button button texto'>VER BUILD</button>
            </div>
          </div>
          <div className='anuncio'>
            <img src={imagemTeste} alt="Anuncio" className='anuncio_img' />
          </div>
        </div>
        <div className="arrow right">
          <IoMdArrowDropright color="#ffff" size={30} onClick={scrollDir} />
        </div>
      </div>

      {/* Botão "ver mais" no final */}
            <div className='app_builds-link_box'>
              <a href='Builds' target='blank'>
              <div className='vermais'>
                <IoMdAdd/>
              <p>Ver mais</p>
              </div>
              </a>
            </div>
    </section>
  )
}

export default Builds
