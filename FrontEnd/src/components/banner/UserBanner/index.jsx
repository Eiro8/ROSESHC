import React, { useContext } from 'react'
import styles from './styles.module.css'
import { AppContent } from '../../../context/AppContext'


const UserBanner = () => {

  const {userData} = useContext(AppContent);
  const userName  = userData.name;

  return (
    <div className={styles.userBanner}>
        <p className={styles.userName} title={userName}>Ver Conta</p>
        <img src={userData? userData.photo : ''} alt={'Imagem indisponivel'} title={`foto de perfil de ${userName}`} />
    </div>
  )
}

export default UserBanner