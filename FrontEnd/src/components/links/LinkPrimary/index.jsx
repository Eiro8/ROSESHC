import React from 'react'
import styles from './styles.module.css'

const LinkPrimary = ({ link, text }) => {
    return (
        
    <a href={link} title={text} rel='noopener noreferrer' target='self' className={styles.link}>
        {text}
    </a>
  )
}

export default LinkPrimary