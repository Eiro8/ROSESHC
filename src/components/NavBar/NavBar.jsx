import React from 'react'
import './NavBar.css'
import RosesICON from '../../assets/RosesICON.png' // minha logo


function NavBar() {
  return (
    <nav className='app_navbar'>
      <div className='app_navbar-logo'>
        <img src={RosesICON} alt="RosesHClub" />
      </div>

    </nav>

  )
}

export default NavBar