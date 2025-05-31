import React from 'react'
import styles from './styles.module.css'
const UserBanner = ({userName,userPhoto}) => {

  return (
    <div className={styles.userBanner}>
        <p className={styles.userName} title={userName}>{userName}</p>
        <img src={userPhoto} alt={'Imagem indisponivel'} title={`foto de perfil de ${userName}`} />
    </div>
  )
}

export default UserBanner