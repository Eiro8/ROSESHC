import './App.css';
import AboutUs from './components/AboutUs/AboutUs';
import Builds from './components/Builds/Builds';
import Header from './components/Header/Header';
import NavBar from './components/NavBar/NavBar';
import Comunidade from './components/Comunidade/Comunidade';
import Noticias from './components/Noticias/Noticias';
import Footer from './components/Footer/Footer'
function App() {
  return (
    <div>
      <NavBar/>
      <Header/>
      <Builds/>
      <Comunidade/>
      <Noticias/>
      <AboutUs/>
      <Footer/>
    </div>



  );
}

export default App;
