import React from 'react'
import './Header.css'
import { IoMdArrowForward } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";


function Header() {
  return (
    <div className='app_header'>
      <div className='app_header-background'>
        <div className='app_header-text'>
          <p className='app_header-Title texto-title'>E aí? Oque deseja fazer?</p></div>
        <div className='app_header-button'>
        <a href='#Comunidade'><button className='app_header-Button button texto'>Ver Comunidade</button></a>
          <a href='#Builder'><button className='app_header-Button button texto'>Montar PC</button></a>
          <a href='#Noticias'><button className='app_header-Button button texto'>Ver Noticias</button></a>
        </div>
        </div>
      </div>
  )
}

export default Header