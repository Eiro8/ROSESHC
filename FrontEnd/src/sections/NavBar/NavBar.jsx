import React, { useContext, useState } from 'react'
import './NavBar.css'
import RosesICON from '../../assets/rhc_fullLogo_white.png' // minha logo
import { GiHamburgerMenu } from 'react-icons/gi'
import { IoMdClose, IoMdContact } from "react-icons/io";
import LinkPrimary from '../../components/links/TextLinks/LinkPrimary';
import LinkSecondary from '../../components/links/TextLinks/LinkSecondary';
import UserBanner from '../../components/banner/UserBanner';
import SearchBarFull from '../../components/inputs/InputSearchBar';
import LinkSVG from '../../components/links/ButtonLinks/LinkSVG';
import ButtonSVG from '../../components/buttons/ButtonSVG';
import ImageLink from '../../components/imageLink/index'
import { useNavigate } from 'react-router-dom';
import { AppContent, AppContextProvider } from '../../context/AppContext';

const NavBar = () => {

  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setIsLoggedin } = useContext(AppContent)


  const {AuthState, setAuthState} = useContext(AppContent);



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
  //logica para navegação da página

  const handleLogin = () => {
    navigate('/login');
  }


  return (
    <nav className='app_navbar'>
      <div className='app_navbar-logo'>
        <ImageLink onClick={() => navigate('/')} src={RosesICON} alt={'RosesHClub'} />
      </div>
      <ul className='app_navbar-links'>
        <li><LinkPrimary link={'#Builds'} text='Builds' /></li>
        <li><LinkPrimary link={'#Noticias'} text='Noticias' /></li>
        <li><LinkPrimary link={'#Reviews'} text='Reviews' /></li>
        <li><LinkPrimary link={'#Mercado'} text='Mercado' /></li>
        <li><LinkPrimary link={'#Peças'} text='Peças' /> </li>
      </ul>
      <div className='app_navbar-smallscreen'>
        <ButtonSVG title={'Abrir Menu'} onClick={() => setToggleMenu(true)}
          svg={
            <GiHamburgerMenu
              color='#fff'
              fontSize={27}
            />}
        />

        {/* caso o toggleMenu esteja ativado, ira ativar o navbarsmallscreen overlay, precisando ser clicado no GiHamburger denovo para sair do overlay */}
        <div className={`app_navbar-smallscreen_overlay ${toggleMenu ? "open" : ""}`}>
          <div className='app_navbar-smallscreen_overlay_header'>
            <ImageLink src={RosesICON} alt={'RosesHClub'} link={'#Home'} />
            <ButtonSVG
              title={'Fechar Menu'}
              onClick={() => setToggleMenu(false)}
              svg={<IoMdClose color='#fff' fontSize={27} />}
              ClassName='overlay_close'
            />
          </div>
          <h3 className='app_navbar-h3'>Seções do site</h3>
          <ul className='app_navbar-smallscreen-links'>
            <li><LinkSecondary link={'#Builds'} text='Builds' /></li>
            <li><LinkSecondary link={'#Noticias'} text='Noticias' /></li>
            <li><LinkSecondary link={'#Reviews'} text='Reviews' /></li>
            <li><LinkSecondary link={'#Mercado'} text='Mercado' /></li>
            <li><LinkSecondary link={'#Peças'} text='Peças' /> </li>
          </ul>
          <h3 className='app_navbar-h3'>Ajuda e Informações</h3>
          <ul className='app_navbar-smallscreen-links'>
            <li><LinkSecondary link={'#Conta'} text='Conta' /></li>
            <li><LinkSecondary link={'#SobreNos'} text='Sobre nós' /></li>
            <li><LinkSecondary link={'#Contato'} text='Contato' /> </li>
          </ul>
        </div>

      </div>
      <div className='app_navbar-components'>
        <div className='app_navbar-searchBar'>
          <SearchBarFull placeholder={'Clique para pesquisar'} />
        </div>
        <div className='app_navbar-login'>
          {userData ? (<div>{userData.name[0].toUpperCase()}</div>) :
            (<ButtonSVG
              svg={<><p>Entrar</p> <IoMdContact color='#fff' fontSize={27} title='Registrar-se' /> </>}
              onClick={handleLogin}

            />)}
        </div>
      </div>

    </nav >
  )
}

export default NavBar