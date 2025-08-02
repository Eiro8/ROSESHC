import {Route, Routes, BrowserRouter} from 'react'
import AboutUs from './sections/AboutUs/AboutUs'
import Builds from './sections/Builds/Builds';
import Header from './sections/Header/Header';
import NavBar from './sections/NavBar/NavBar';
import Noticias from './sections/Noticias/Noticias';
import Footer from './sections/Footer/Footer'

function App() {
  return (
    
    <div>
      <NavBar/>
      <Header/>
      <Builds/>
      <Noticias/>
      <AboutUs/>
      <Footer/>
    </div>



  );
}

export default App;
