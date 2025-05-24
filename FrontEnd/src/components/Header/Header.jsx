import React, { useState } from 'react';
import './Header.css'
import { IoMdSearch } from "react-icons/io";
import anuncioImg from '../../assets/intel.png'


function Header() {

  const [pesquisa, setPesquisa] = useState('');

  const handlePesquisar = () => {
    console.log('Pesquisando:', pesquisa);
    // adicionar lógica de busca
  };

  return (
    <header className='app_header'>
      <div className='anuncio'>
        <img src={anuncioImg} alt="Anuncio " />
      </div>
      <div className='app_header-wrapper'>
        <div className='app_header-text'>
          <p className='app_header-Title texto-title'>E aí? Oque deseja fazer?</p>
        </div>
        <div className='app_header-components'>
          <div className='app_header-searchBar'>
            <input
              placeholder='Pesquisar uma peça...'
              type='text'
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
            />
            <button className='app_header_search-button' onClick={handlePesquisar}>
              <IoMdSearch size={20} />
            </button>
          </div>
          <div className='app_header-button'>
            <a href='#Comunidade'><button className='app_header-Button button texto'>Ver Comunidade</button></a>
            <a href='#Builder'><button className='app_header-Button button texto'>Montar PC</button></a>
            <a href='#Noticias'><button className='app_header-Button button texto'>Ver Noticias</button></a>
            <a href='#Mercado'><button className='app_header-Button button texto'>Mercado</button></a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header