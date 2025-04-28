import React, { useState } from 'react'
import './NavBar.css'
import RosesICON from '../../assets/RosesICON.png' // minha logo
import { GiHamburgerMenu } from 'react-icons/gi'
import { IoMdClose } from "react-icons/io";
import { IoMdSearch } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import { IoMdContact } from "react-icons/io";
import { IoMdConstruct } from "react-icons/io";

const NavBar = () => {
  // boolean para usar o GiHamburger, nosso hamburgi
  const [toggleMenu, setToggleMenu] = React.useState(false);
  //boolean para poder ver ou nao a aba de pesquisa
  const [searchVisible, setSearchVisible] = useState(false);
  //boolean para "pesquisar" na aba de pesquisa
  const [searchQuery, setSearchQuery] = useState('');
  // logica para a aba de pesquisa
  const Pesquisa = () => {
    if (searchVisible) {
      // Quando a caixa de pesquisa está visível e o ícone de busca é clicado novamente
      console.log('Pesquisando por:', searchQuery); // Fazer pesquisa, como uma consulta a uma API ou filtragem
    } else {
      setSearchVisible(true); // Exibe a caixa de pesquisa
    }
  };
  // logica para fechar a aba de pesquisa
  const FechaPesquisa = () => {
    // Fecha a caixa de pesquisa
    setSearchVisible(false);
    setSearchQuery(''); // Reseta o conteúdo do input, se desejar
  };
  const [Logado, NaoLogado] = useState(false);


  return (
    <nav className='app_navbar'>
      {/* a logo da minha pag, dentro da div por motivos de estilizacao */}
      <div className='app_navbar-logo'>
        <a href='#Home'><img src={RosesICON} alt="RosesHClub" className='logo' /></a>
      </div>
      {/* Links da Navbar, vao levar o usuario pra cada parte da pag */}
      <ul className='app_navbar-links'>
        <li className='pi_opensans'><a href='#Builds'>Builds</a></li>
        <li className='pi_opensans'><a href='#Assistente'>Assistente</a></li>
        <li className='pi_opensans'><a href='#Noticias'>Noticias</a></li>
        <li className='pi_opensans'><a href='#Comunidade'>Comunidade</a></li>
        {/*<
          li className='pi_opensans'><a href='#Ofertas'>Ofertas</a></li>
          */}
      </ul>
      {/* div da navbar pra quando se esta em um dispositivo de tela menor, configurado no css pra apresentar o GiHamburger ao inves dos links conforme o tamanho da tela */}
      <div className='app_navbar-smallscreen'>
        <GiHamburgerMenu color='#fff' fontSize={27} onClick={() => setToggleMenu(true)} />
        {/* caso o toggleMenu esteja ativado, ira ativar o navbarsmallscreen overlay, precisando ser clicado no GiHamburger denovo para sair do overlay */}
        {toggleMenu && (
          <div className='app_navbar-smallscreen_overlay'>
            <IoMdClose className='overlay_close' color='#fff' fontSize={27} onClick={() => setToggleMenu(false)} />
            <ul className='app_navbar-smallscreen-links'>
              <a href='#Home'><img src={RosesICON} alt='RosesHClub' className='logo'/></a>
              <li className='pi_opensans-title'>Categorias</li>
              <li className='pi_opensans'><a href='#Builds'>Builds</a></li>
              <li className='pi_opensans'><a href='#Assistente'>Assistente</a></li>
              <li className='pi_opensans'><a href='#Noticias'>Noticias</a></li>
              <li className='pi_opensans'><a href='#Comunidade'>Comunidade</a></li>
              {/*<li className='pi_opensans'><a href='#Ofertas'>Ofertas</a></li>*/}
              <li className='pi_opensans-title'>Ajuda e Informações</li>
              <li className='pi_opensans'><a href="#Conta">Minha Conta</a></li>
              <li className='pi_opensans'><a href='#SobreNos'>Sobre Nós</a></li>

            </ul>
          </div>
        )}
      </div>
      {/* os componentes da navbar, ou seja:  os svgs de conta, builder e favoritos e a caixa de pessquisa */}
      <div className='app_navbar-components'>
        {/* Barra de Fecha */}
        <div className='app_navbar-search'>
          <IoMdSearch color='#fff' fontSize={27} onClick={Pesquisa} />
        </div>
        {searchVisible && (
          <div className='app_navbar-search-box'>
            <IoMdClose color='#fff' fontSize={27} onClick={FechaPesquisa} /> {/* pra fechar a pesquisa */}
            <input
              type='text'
              placeholder='Pesquisar...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} // para atualizar input conforme o user digita
            />
          </div>
        )}
        <div className='app_navbar-imgbutton'>
          <div className='app_navbar-builder'>

            < a href='#Builder'><IoMdConstruct color='#fff' fontSize={27} onClick={() => { }} /></a>
          </div>
          <div className='app_navbar-favorites'>
            <a href='#Favoritos'><IoMdHeart color='#fff' fontSize={27} onClick={() => { }} /></a>
          </div>
          <div className='app_navbar-account'>
            {Logado ? (
              // Se o usuário está logado, mostra o SVG
              <a href='#Conta'>
                <IoMdContact color='#fff' fontSize={27} />
              </a>
            ) : (
              // Se não está logado, mostra Logar | Registrar
              <div className="app_navbar-login">
                <a href="#login" style={{ marginRight: '10px', color: '#fff' }}>Logar | Registrar</a> 
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>

  )
}

export default NavBar