import React, {useState} from 'react'
import './NavBar.css'
import RosesICON from '../../assets/RosesICON.png' // minha logo
import { GiHamburgerMenu } from 'react-icons/gi'


const NavBar = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);


  return (
    <nav className='app_navbar'>
      {/* a logo da minha pag, dentro da div por motivos de estilizacao */}
      <div className='app_navbar-logo'>
       <img src={RosesICON} alt="RosesHClub" className='logo' />
      </div>
      {/* Links da Navbar, vao levar o usuario pra cada parte da pag */}
        <ul className='app_navbar-links'>
          <li className='pi_opensans'><a href='#Home'>Home</a></li>
          <li className='pi_opensans'><a href='#Builds'>Builds</a></li>
          <li className='pi_opensans'><a href='#Assistente'>Assistente</a></li>
          <li className='pi_opensans'><a href='#Noticias'>Noticias</a></li>
          <li className='pi_opensans'><a href='#Comunidade'>Comunidade</a></li>
          <li className='pi_opensans'><a href='#SobreNos'>Sobre Nós</a></li>
      </ul>
      <div className='app_navbar-login'>
      <a href='#login' className='pi_opensans'>Logar | Registrar</a>
        </div>

        <div className='app_navbar-smallscreen'>
          <GiHamburgerMenu color='#fff' fontSize={27} onClick={() => setToggleMenu(true)}/>
           
           
           {toggleMenu && (
            <div className='app_navbar-smallscreen_overlay flex__center slide-bottom'>
              <GiHamburgerMenu color='#fff' fontSize={27} onClick={() => setToggleMenu(false)}/>
              <ul className='app_navbar-smallscreen-links'>
                <li className='pi_opensans'><a href='#Home'>Home</a></li>
                <li className='pi_opensans'><a href='#Builds'>Builds</a></li>
                <li className='pi_opensans'><a href='#Assistente'>Assistente</a></li>
                <li className='pi_opensans'><a href='#Noticias'>Noticias</a></li>
                <li className='pi_opensans'><a href='#Comunidade'>Comunidade</a></li>
                <li className='pi_opensans'><a href='#SobreNos'>Sobre Nós</a></li>
              </ul>
            </div>
           )}
        </div>


        
    

    </nav>

  )
}

export default NavBar