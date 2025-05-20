import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className='app_footer'>
      <div className='app_footer-container'>
        <div className='app_footer-column app_footer-brand'>
          <address>{/*
            Rua Exemplo, 123<br />
            São Paulo, SP - Brasil<br />
            <br />
            <strong>Telefone:</strong> +55 11 9999-9999<br />*/}
            <strong>Email:</strong> support@rhc.com
          </address>
        </div>

        <div className='app_footer-column'>
          <h4>Links rápidos</h4>
          <ul>
            <li><a href='#Builds'>Builds</a></li>
            <li><a href='#Reviews'>Reviews</a></li>
            <li><a href='#Precos'>Preços</a></li>
            <li><a href='#Noticias'>Notícias</a></li>
            <li><a href='#Contato'>Contato</a></li>
          </ul>
        </div>

        <div className='app_footer-column'>
          <h4>Redes Sociais</h4>
          <ul>
            <li><a href='#'>Twitter</a></li>
            <li><a href='#'>Instagram</a></li>
            <li><a href='#'>Facebook</a></li>
            <li><a href='#'>BlueSky</a></li>
          </ul>
        </div>

        <div className='app_footer-column'>
          <h4>Termos e Políticas</h4>
          <ul>
            <li><a href='#Termos'>Termos de serviço</a></li>
            <li><a href='#Cookies'>Política de cookies</a></li>
            <li><a href='#Privacidade'>Política de privacidade</a></li>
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
