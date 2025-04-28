import React from 'react'
import './Builds.css'
import { IoMdArrowDropright } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";
import { IoMdContact } from "react-icons/io";


function Builds() {
  return (
    <div className="app_build-Box">
      <div className="arrow left">
        <IoMdArrowDropleft color="#fff" size={30} onClick={() => { }} />
      </div>

      <div className="app_build-Carrosel">
        <div className="app_build">
          <div className='app_build-User'>
            <div className='app_build-Foto'>
              <IoMdContact color='#000000' size={27} onClick={() => {}}/>
            </div>
            <div className='app_build-Nome texto'>Nome</div>
          </div>
          <div className='app_build-review'>
            <div className='app_build-Titulo texto'>Build pra fortnite</div>
            <div className='app_build-Preco texto'>1.590,99 R$</div>
            <div className='app_build-Descricao texto'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam veritatis consequatur vitae eaque dolor, ratione architecto temporibus quis, esse, iure quas iusto autem! Sint animi iusto temporibus ex nesciunt ullam.</div>
          </div>
        </div>
      </div>

      <div className="arrow right">
        <IoMdArrowDropright color="#fff" size={30} onClick={() => { }} />
      </div>
    </div>

  )
}

export default Builds