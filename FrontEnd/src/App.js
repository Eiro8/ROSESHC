import AboutUs from './components/sections/AboutUs/AboutUs'
import Builds from './components/sections/Builds/Builds';
import Header from './components/sections/Header/Header';
import NavBar from './components/sections/NavBar/NavBar';
import Noticias from './components/sections/Noticias/Noticias';
import Footer from './components/sections/Footer/Footer'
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
