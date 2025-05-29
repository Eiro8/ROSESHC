import React from 'react'
import styles from './styles.module.css'

const LinkSecondary = ({ link, text }) => {
    return (
        
    <a href={link} title={text} rel='noopener noreferrer' className={styles.link}>
        {text}
    </a>
  )
}

export default LinkSecondary