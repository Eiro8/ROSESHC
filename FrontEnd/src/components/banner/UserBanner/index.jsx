import React, { useContext } from 'react'
import styles from './styles.module.css'
import { AppContent } from '../../../context/AppContext'


const UserBanner = ({onClick}) => {

    const { userData } = useContext(AppContent);

    return (
        <button className={styles.userBanner} onClick={onClick}>
            <div className={styles.userInfo}>
                <div className={styles.user_img_wrapper}>
                    <span className={styles.user_img}>
                        {userData?.name?.[0]?.toUpperCase() || 'A'}
                    </span>
                </div>
                <p className={styles.userName}>{userData?.name || 'Usuário'}</p>
            </div>
        </button>
    )
}

export default UserBanner