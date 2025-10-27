import './Header.css'
import LinkBtnPrimary from '../../components/links/ButtonLinks/ButtonPrimary';
import SearchBarFull from '../../components/inputs/InputSearchBar/index'
import Anuncio from '../../components/anuncio';
import { useContext } from 'react';
import { AppContent } from '../../context/AppContext';


function Header() {
  /* codigo para poder fazer minha barra de pesquisa funcionar com api de dados*/
  const handleBuscaPecas = (termo) => {
    console.log('Buscando Peças:', termo);
    // Aqui você chama sua API de produtos ou faz filtro
  };

  const {userData} = useContext(AppContent);

const nome = 'joao';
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

        <h1 className='app_header-title'>E aí {userData? userData.name : ''}? Oque deseja fazer?</h1>

        <div className='app_header-components'>

          <div className='searchBar'>
            <SearchBarFull placeholder={'Pesquisar peças...'} onSearch={handleBuscaPecas} />
          </div>
          <div className='app_header-buttons'>
            <LinkBtnPrimary link='#Comunidade' text={'Ver Comunidade'} />
            <LinkBtnPrimary link='/builder' text='Montar PC' />
            <LinkBtnPrimary link='#Noticias' text='Ver Noticias' />
            <LinkBtnPrimary link='#Mercado' text='Mercado' />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header