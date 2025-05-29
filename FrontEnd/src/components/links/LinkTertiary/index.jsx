import React from 'react'
import styles from './styles.module.css'

const LinkTertiary = ({ link, text }) => {
    return (
        
    <a href={link} title={text} rel='noopener noreferrer' className={styles.link}>
        {text}
    </a>
  )
}

export default LinkTertiary