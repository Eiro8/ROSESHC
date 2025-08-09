import styles from './Home.module.css'
import NavBar from '../../sections/NavBar/NavBar'
import Builds from '../../sections/Builds/Builds'
import Noticias from '../../sections/Noticias/Noticias'
import AboutUs from '../../sections/AboutUs/AboutUs'
import Footer from '../../sections/Footer/Footer'
import Header from '../../sections/Header/Header'

import React from 'react'

const Home = () => {
  return (

    // construção da page home, terminar em breve
    <div>
      <NavBar/>
      <Header />
      <Builds />
      <Noticias />
      <AboutUs />
      <Footer />
    </div>
  )
}

export default Home;