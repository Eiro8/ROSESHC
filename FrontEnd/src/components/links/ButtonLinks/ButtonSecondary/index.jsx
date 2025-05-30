import React from 'react'
import styles from './styles.module.css'



const LinkBtnSecundario = ({ link, text }) => {

    return (
        <a href={link} rel='noopener noreferrer' target='_blank' className={styles.button}>
            <p className={styles.text}>{text}</p>
        </a>
    )
}

export default LinkBtnSecundario