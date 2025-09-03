import React, { useContext } from 'react'
import styles from './styles.module.css'
import { AppContent } from '../../../context/AppContext'


const UserBanner = () => {

    const { userData } = useContext(AppContent);

    return (
        <div className={styles.userBanner}>
            {userData?.name?.[0]?.toUpperCase() || 'U'}
        </div>
    )
}

export default UserBanner