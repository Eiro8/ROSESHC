import React from 'react'
import styles from './styles.module.css'

const LinkBtnPrimary = ({link, text,target}) => {
  return (
    <a href={link} target={target} rel='noreferrer noopener' className={styles.button} title={text}>
        <p className={styles.text}>{text}</p>
    </a>
  )
}

export default LinkBtnPrimary