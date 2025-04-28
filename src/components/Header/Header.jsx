import React from 'react'
import './Header.css'
import { IoMdArrowForward } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";


function Header() {
  return (
    <div className='app_header'>
      <div className='app_header-background'>
        <div className='app_header-text'>
          <text>Qual é seu Objetivo?</text></div>
        <div className='app_header-button'>
          <button>Montar PC</button>
          <button>Ver Ofertas</button>
        </div>
        </div>
      </div>
  )
}

export default Header