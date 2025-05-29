import React, { useState } from 'react';
import './Header.css'
import { IoMdSearch } from "react-icons/io";
import BtnPrimary from '../../components/buttons/ButtonPrimary/index'
import SearchBarFull from '../../components/inputs/InputSearchBar/index'
import Anuncio from '../../components/anuncio';


function Header() {
  /* codigo para poder fazer minha barra de pesquisa funcionar com api de dados*/
  const handleBuscaPecas = (termo) => {
    console.log('Buscando Peças:', termo);
    // Aqui você chama sua API de produtos ou faz filtro
  };

  return (
    <header className='app_header'>

      <div className='anuncioContainer'>
        <Anuncio/>

        {/* codigo real de anuncio do google, buscar aprender sobre como funcionam pois eu já ajustei o .anuncio
        <ins className="adsbygoogle"
          style={{ display: 'block', width: '100%', height: '200px' }}
          data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"
          data-ad-slot="yyyyyyyyyy"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
          */}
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