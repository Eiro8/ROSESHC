import React, { useState } from 'react';
import './Header.css'
import { IoMdSearch } from "react-icons/io";
import anuncioImg from '../../assets/intel.png'
import BtnPrimary from '../../components/buttons/ButtonPrimary/index'
import SearchBarFull from '../../components/searchbar';


function Header() {
  /* codigo para poder fazer minha barra de pesquisa funcionar com api de dados*/
  const handleBuscaPecas = (termo) => {
    console.log('Buscando Peças:', termo);
    // Aqui você chama sua API de produtos ou faz filtro
  };

  return (
    <header className='app_header'>

      <div className='anuncio'>
        <img src={anuncioImg} alt="Anuncio " />
      </div>

      <div className='app_header_content-wrapper'>

        <h1 className='app_header-title'>E aí? Oque deseja fazer?</h1>

        <div className='app_header-components'>

          <div className='searchBar'>
            <SearchBarFull placeholder={'Pesquisar peças...'} onSearch={handleBuscaPecas} />
          </div>
          <div className='app_header-buttons'>
            <BtnPrimary link='#Comunidade' text={'Ver Comunidade'} />
            <BtnPrimary link='#Builder' text='Montar PC' />
            <BtnPrimary link='#Noticias' text='Ver Noticias' />
            <BtnPrimary link='#Mercado' text='Mercado' />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header