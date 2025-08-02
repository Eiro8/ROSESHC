import styles from './home.module.css'
import NavBar from '../../sections/NavBar/NavBar'
import Builds from '../../sections/Builds/Builds'
import Noticias from '../../sections/Noticias/Noticias'
import AboutUs from '../../sections/AboutUs/AboutUs'
import Footer from '../../sections/Footer/Footer'
import Header from '../../sections/Header/Header'

import React from'react'

export const Home = () => {
  return (

    // construção da page home, terminar em breve
    <div>
      <NavBar/>
      <Header/>
      <Builds />
      
    </div>
  )
}
