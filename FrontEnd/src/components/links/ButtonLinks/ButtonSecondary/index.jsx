import React from 'react'
import styles from '../ButtonSecondary/styles.module.css'



const LinkBtnSecundario = ({ link, text,target }) => {

    return (
        <a href={link} rel='noopener noreferrer' target={target} className={styles.button}>
            <p className={styles.text}>{text}</p>
        </a>
    )
}

export default LinkBtnSecundario