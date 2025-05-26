import React, { useState } from 'react';
import './Header.css'
import { IoMdSearch } from "react-icons/io";
import anuncioImg from '../../assets/intel.png'
import BtnPrimary from '../../components/buttons/ButtonPrimary/index'
import SearchBarFull from '../../components/searchbar';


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
          <h1 className='app_header-Title '>E aí? Oque deseja fazer?</h1>
        </div>
        <div className='app_header-components'>
          <div className='app_header-searchBar'>
          <SearchBarFull/>
          </div>
          <div className='app_header-buttons'>
            <BtnPrimary link='#Comunidade' text={'Ver Comunidade'} className='app_header-Button button' />
            <BtnPrimary link='#Builder' text='Montar PC' />
            <BtnPrimary link='#Noticias' text='Ver Noticias' />
            <BtnPrimary link='#Mercado' text='Mercado' />

           {/* <a href='#Comunidade'><button className='app_header-Button button p'>Ver Comunidade</button></a>
            <a href='#Builder'><button className='app_header-Button button p'>Montar PC</button></a>
            <a href='#Noticias'><button className='app_header-Button button p'>Ver Noticias</button></a>
            <a href='#Mercado'><button className='app_header-Button button p'>Mercado</button></a>
            */}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header