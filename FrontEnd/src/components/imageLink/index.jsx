import React from 'react'
import styles from './styles.module.css'

const ImageLink = ({link,src,alt}) => {
  return (
    <a href={link} rel='noopener noreferrer' target='self' className={styles.link}>
        <img src={src} alt={alt} className={styles.image} />
    </a>
  )
}


export default ImageLink