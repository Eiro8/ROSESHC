import React from 'react'
import './Footer.css'
import LinkSecondary from '../../components/links/TextLinks/LinkSecondary'

function Footer() {
  return (
    <footer className='app_footer container'>
      <div className='app_footer-wrapper'>
        <div className='app_footer-column app_footer-brand'>
          <address>
            <strong>Email:</strong> support@rhc.com
          </address>
        </div>

        <div className='app_footer-column'>
          <h4>Links rápidos</h4>
          <ul>
            <li><LinkSecondary link={'#'} text={'Builds'}/></li>
            <li><LinkSecondary link={'#'} text={'Review'}/></li>
            <li><LinkSecondary link={'#'} text={'Preços'}/></li>
            <li><LinkSecondary link={'#'} text={'Noticias'}/></li>
            <li><LinkSecondary link={'#'} text={'Contato'}/></li>
          </ul>
        </div>

        <div className='app_footer-column'>
          <h4>Redes Sociais</h4>
          <ul>
            <li><LinkSecondary link={'#'} text={'Twitter'}/></li>
            <li><LinkSecondary link={'#'} text={'Instagram'}/></li>
            <li><LinkSecondary link={'#'} text={'Facebook'}/></li>
            <li><LinkSecondary link={'#'} text={'BlueSky'}/></li>
            <li><LinkSecondary link={'#'} text={'Github'}/></li>
          </ul>
        </div>

        <div className='app_footer-column'>
          <h4>Termos e Políticas</h4>
          <ul>
            <li><LinkSecondary link={'#'} text={'Termos de serviço'}/></li>
            <li><LinkSecondary link={'#'} text={'Política de serviço'}/></li>
            <li><LinkSecondary link={'#'} text={'Política de privacidade'}/></li>
          </ul>
        </div>
      </div>

      <div className='app_footer-bottom'>
        <p>© 2025 Roses Hardware Club. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
