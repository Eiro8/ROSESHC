import React from 'react'
import styles from "./styles.module.css"

const BtnTertiary = ({ link, text }) => {

    return (

            <a href={link} target='self' rel='noreferrer noopener' className={styles.button}>
                <p className={styles.text}>{text}</p>
            </a>
    )
}

export default BtnTertiary