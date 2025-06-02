import React from 'react'
import styles from './styles.module.css'

const TitleWrapper = ({ flair, flairLink, title }) => {
    return (
        <div className={styles.titlewrap}>
            <a className={styles.flair} href={flairLink} rel='noopener noreferrer' title={flair}>{flair}</a>
            <h3 className={styles.titulo} title={title}>{title}</h3>
        </div>
    )
}

export default TitleWrapper