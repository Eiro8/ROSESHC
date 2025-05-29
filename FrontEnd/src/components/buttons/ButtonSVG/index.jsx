import React from 'react'
import styles from './styles.module.css'

const ButtonSVG = ({title,svg,onClick}) => {
  return (
    <div title={title} className={styles.button} role="button" tabIndex="0" onClick={onClick}>
        {svg}
    </div>
  )
}

export default ButtonSVG