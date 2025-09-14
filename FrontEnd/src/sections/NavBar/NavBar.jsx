import React, { useContext, useState } from 'react';
import './NavBar.css';
import { useNavigate } from 'react-router-dom';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdContact, IoMdClose } from 'react-icons/io';
import ImageLink from '../../components/imageLink';
import LinkPrimary from '../../components/links/TextLinks/LinkPrimary';
import LinkSecondary from '../../components/links/TextLinks/LinkSecondary';
import UserBanner from '../../components/banner/UserBanner';
import ButtonSVG from '../../components/buttons/ButtonSVG';
import SearchBarFull from '../../components/inputs/InputSearchBar';
import { AppContent } from '../../context/AppContext';
import RosesICON from '../../assets/rhc_fullLogo_white.png';

// Arrays de links
const siteSections = [
  { link: '#Builds', text: 'Builds' },
  { link: '#Noticias', text: 'Noticias' },
  { link: '#Reviews', text: 'Reviews' },
  { link: '#Mercado', text: 'Mercado' },
  { link: '#Peças', text: 'Peças' },
];

const userLinks = [
  { link: '#Perfil', text: 'Perfil' },
  { link: '#Reviews', text: 'Reviews' },
  { link: '#Builds', text: 'Builds' },
  { link: '#Config', text: 'Configurações' },
];

const NavBar = () => {
  const navigate = useNavigate();
  const { userData } = useContext(AppContent);

  const [toggleMenu, setToggleMenu] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar__logo">
        <ImageLink onClick={() => navigate('/')} src={RosesICON} alt="RosesHClub" />
      </div>

      {/* Links Desktop */}
      <ul className="navbar__links">
        {siteSections.map((s) => (
          <li key={s.link}>
            <LinkPrimary {...s} />
          </li>
        ))}
      </ul>

      {/* Mobile Hamburger */}
      <div className="navbar__mobile">
        <ButtonSVG
          title="Abrir Menu"
          onClick={() => setToggleMenu(true)}
          svg={<GiHamburgerMenu color="#fff" fontSize={27} />}
        />

        <div className={`navbar__mobile-menu ${toggleMenu ? 'open' : ''}`}>
          <div className="navbar__mobile-header">
            <ImageLink src={RosesICON} alt="RosesHClub" link="#Home" />
            <ButtonSVG
              title="Fechar Menu"
              onClick={() => setToggleMenu(false)}
              svg={<IoMdClose color="#fff" fontSize={27} />}
              ClassName="mobile-close-btn"
            />
          </div>

          <h3 className="navbar__title">Seções do site</h3>
          <ul className="navbar__menu-list">
            {siteSections.map((s) => (
              <li key={s.link}>
                <LinkSecondary {...s} />
              </li>
            ))}
          </ul>

          <h3 className="navbar__title">Ajuda e Informações</h3>
          <ul className="navbar__menu-list">
            {[
              { link: '#Conta', text: 'Conta' },
              { link: '#SobreNos', text: 'Sobre nós' },
              { link: '#Contato', text: 'Contato' },
            ].map((l) => (
              <li key={l.link}>
                <LinkSecondary {...l} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Search + User */}
      <div className="navbar__actions">
        <div className="navbar__search">
          <SearchBarFull placeholder="Clique para pesquisar" />
        </div>

        <div className="navbar__user">
          {userData ? (
            <UserBanner onClick={() => setUserMenu(!userMenu)} />
          ) : (
            <ButtonSVG
              svg={<><p>Entrar</p><IoMdContact color="#fff" fontSize={27} /></>}
              onClick={() => navigate('/login')}
            />
          )}

          {userMenu && (
            <div className="navbar__user-menu">
              <h3 className="navbar__title">Configurações da conta</h3>
              <ul className="navbar__menu-list">
                {userLinks.map((l) => (
                  <li key={l.link}>
                    <LinkSecondary {...l} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
