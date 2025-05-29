import React from 'react'
import styles from './styles.module.css'

const LinkSVG = ({link,title,svg}) => {
  return (
    <a href={link} rel='noopener noreferrer' title={title} className={styles.button}>
        {svg}
    </a>
  )
}

export default LinkSVG