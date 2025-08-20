import React from 'react'
import styles from './styles.module.css'

const ImageLink = ({link,src,alt,onClick}) => {
  return (
    <a href={link} rel='noopener noreferrer' target='self' className={styles.link} onClick={onClick}>
        <img src={src} alt={alt} className={styles.image} />
    </a>
  )
}


export default ImageLink