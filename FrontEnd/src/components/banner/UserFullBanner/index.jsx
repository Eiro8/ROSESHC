import React from 'react'
import styles from './styles.module.css'
import { IoMdContact } from "react-icons/io";

const UserBanner = ({userName,userPhoto}) => {

  return (
    <div className={styles.userBanner}>
        <img src={userPhoto} alt={`Não foi possivel carregar foto de ${userName}`} title={`foto de perfil de ${userName}`} />
        <p className={styles.userName} title={userName}>{userName}</p>
    </div>
  )
}

export default UserBanner