import React from 'react'
import './NavBar.css'
import RosesICON from '../../assets/RosesICON.png' // minha logo


function NavBar() {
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
      <div className='app_user_center'>
        {/* colocar aqui o icon do user e linkar a central do usuario */}
        <a href=''><img src='' alt='User' /></a>
        {/* o login e registro do user, ainda nao fiz essa parte mas o botao vai levar p la */}
        <button className='app_navbar_btn'><a href=''>Logar</a></button>
        <button className='app_navbar_btn'><a href=''>Registrar</a></button>
      </div>

    </nav>

  )
}

export default NavBar